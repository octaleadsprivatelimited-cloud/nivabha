import "@tanstack/react-start/server-only";

import { getFirebaseAuth, getFirestore, isFirebaseConfigured } from "./firebase-admin.server";

const SESSION_COOKIE = "nivabha_admin";
const CSRF_COOKIE = "nivabha_admin_csrf";
const SESSION_MS = 7 * 24 * 60 * 60 * 1000;
const CSRF_SECONDS = 60 * 60;

export type AdminIdentity = {
  uid: string;
  email: string;
  name: string;
  picture?: string;
};

type SessionRecord = AdminIdentity & {
  authTime: number;
  createdAt: number;
  expiresAt: number;
  deleteAt: Date;
};

// Firebase's revocation timestamp is exposed with second precision. Rejecting the
// entire matching second closes the gap where revocation followed session creation
// within that second. A fresh login may need to wait until the next second.
function sessionPredatesRevocation(
  authTimeSeconds: number,
  createdAtMs: number,
  tokensValidAfterTime: string | undefined,
) {
  if (!tokensValidAfterTime) return false;
  const validAfterMs = Date.parse(tokensValidAfterTime);
  if (!Number.isFinite(validAfterMs)) return true;
  const validAfterSecond = Math.floor(validAfterMs / 1000);
  return authTimeSeconds <= validAfterSecond || Math.floor(createdAtMs / 1000) <= validAfterSecond;
}

function configuredSiteUrl() {
  const raw = process.env["SITE_URL"];
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (
      url.protocol !== "https:" &&
      !(url.protocol === "http:" && ["localhost", "127.0.0.1"].includes(url.hostname))
    )
      return null;
    if (url.pathname !== "/" || url.search || url.hash) return null;
    return url;
  } catch {
    return null;
  }
}

function allowedEmails() {
  return new Set(
    (process.env["ADMIN_EMAILS"] ?? "")
      .split(",")
      .map((email) => email.trim().toLowerCase())
      .filter(Boolean),
  );
}

export function isAdminConfigured() {
  return Boolean(configuredSiteUrl() && isFirebaseConfigured() && allowedEmails().size > 0);
}

export function assertSameOrigin(request: Request) {
  const site = configuredSiteUrl();
  const origin = request.headers.get("origin");
  if (!site || !origin || origin !== site.origin) {
    throw new Response("Forbidden", { status: 403 });
  }
}

function cookieValue(request: Request, name: string) {
  const part = request.headers
    .get("cookie")
    ?.split(";")
    .map((value) => value.trim())
    .find((value) => value.startsWith(`${name}=`));
  return part?.slice(name.length + 1);
}

function randomToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function hashToken(token: string) {
  const bytes = new TextEncoder().encode(token);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function cookie(
  name: string,
  value: string,
  maxAgeSeconds: number,
  httpOnly: boolean,
  request?: Request,
) {
  const secure =
    request?.url.startsWith("https://") ||
    process.env["VERCEL"] === "1" ||
    configuredSiteUrl()?.protocol === "https:";
  return [
    `${name}=${value}`,
    "Path=/",
    `Max-Age=${maxAgeSeconds}`,
    "SameSite=Lax",
    ...(httpOnly ? ["HttpOnly"] : []),
    ...(secure ? ["Secure"] : []),
  ].join("; ");
}

export function issueCsrfToken(request?: Request) {
  const token = randomToken();
  return { token, setCookie: cookie(CSRF_COOKIE, token, CSRF_SECONDS, true, request) };
}

function constantTimeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let difference = 0;
  for (let index = 0; index < a.length; index++)
    difference |= a.charCodeAt(index) ^ b.charCodeAt(index);
  return difference === 0;
}

export function assertCsrfToken(request: Request) {
  const fromCookie = cookieValue(request, CSRF_COOKIE);
  const fromHeader = request.headers.get("x-csrf-token");
  if (!fromCookie || !fromHeader || !constantTimeEqual(fromCookie, fromHeader)) {
    throw new Response("Forbidden", { status: 403 });
  }
}

export async function createAdminSession(request: Request, idToken: string) {
  if (!isAdminConfigured()) throw new Response("Admin sign-in is not configured", { status: 503 });
  assertSameOrigin(request);
  assertCsrfToken(request);

  const auth = getFirebaseAuth();
  const decoded = await auth.verifyIdToken(idToken, true).catch(() => {
    throw new Response("Invalid sign-in token", { status: 401 });
  });
  const email = decoded.email?.trim().toLowerCase();
  if (
    !email ||
    decoded.email_verified !== true ||
    decoded.firebase?.sign_in_provider !== "google.com" ||
    !allowedEmails().has(email) ||
    !decoded.auth_time ||
    Date.now() / 1000 - decoded.auth_time > 5 * 60 ||
    decoded.auth_time - Date.now() / 1000 > 60
  ) {
    throw new Response("This Google account is not authorized", { status: 403 });
  }

  const user = await auth.getUser(decoded.uid).catch(() => {
    throw new Response("This Google account is not authorized", { status: 403 });
  });
  const now = Date.now();
  if (
    user.disabled ||
    !user.emailVerified ||
    user.email?.trim().toLowerCase() !== email ||
    sessionPredatesRevocation(decoded.auth_time, now, user.tokensValidAfterTime)
  ) {
    throw new Response("This Google account is not authorized", { status: 403 });
  }

  const sessionToken = randomToken();
  const record: SessionRecord = {
    uid: decoded.uid,
    email,
    name: user.displayName ?? email,
    ...(user.photoURL ? { picture: user.photoURL } : {}),
    authTime: decoded.auth_time,
    createdAt: now,
    expiresAt: now + SESSION_MS,
    deleteAt: new Date(now + SESSION_MS),
  };
  await getFirestore()
    .collection("admin_sessions")
    .doc(await hashToken(sessionToken))
    .set(record);
  return cookie(SESSION_COOKIE, sessionToken, SESSION_MS / 1000, true, request);
}

export async function getAdminSession(request: Request): Promise<AdminIdentity | null> {
  if (!isAdminConfigured()) return null;
  const token = cookieValue(request, SESSION_COOKIE);
  if (!token || !/^[a-f0-9]{64}$/.test(token)) return null;

  const snapshot = await getFirestore()
    .collection("admin_sessions")
    .doc(await hashToken(token))
    .get();
  if (!snapshot.exists) return null;
  const record = snapshot.data() as SessionRecord | undefined;
  if (
    !record ||
    !Number.isFinite(record.authTime) ||
    !Number.isFinite(record.createdAt) ||
    record.expiresAt <= Date.now() ||
    !allowedEmails().has(record.email)
  )
    return null;

  try {
    const user = await getFirebaseAuth().getUser(record.uid);
    if (
      user.disabled ||
      !user.emailVerified ||
      user.email?.trim().toLowerCase() !== record.email ||
      sessionPredatesRevocation(record.authTime, record.createdAt, user.tokensValidAfterTime)
    )
      return null;
  } catch {
    return null;
  }

  return {
    uid: record.uid,
    email: record.email,
    name: record.name,
    ...(record.picture ? { picture: record.picture } : {}),
  };
}

export async function requireAdmin(request: Request): Promise<AdminIdentity> {
  const admin = await getAdminSession(request);
  if (!admin) throw new Response("Unauthorized", { status: 401 });
  return admin;
}

export async function revokeAdminSession(request: Request) {
  assertSameOrigin(request);
  assertCsrfToken(request);
  const token = cookieValue(request, SESSION_COOKIE);
  if (token && /^[a-f0-9]{64}$/.test(token)) {
    await getFirestore()
      .collection("admin_sessions")
      .doc(await hashToken(token))
      .delete();
  }
  return cookie(SESSION_COOKIE, "", 0, true, request);
}
