import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const firebase = vi.hoisted(() => ({
  verifyIdToken: vi.fn(),
  getUser: vi.fn(),
  getFirestore: vi.fn(),
}));

vi.mock("@/lib/firebase-admin.server", () => ({
  isFirebaseConfigured: () => true,
  getFirebaseAuth: () => ({ verifyIdToken: firebase.verifyIdToken, getUser: firebase.getUser }),
  getFirestore: firebase.getFirestore,
}));

import {
  assertCsrfToken,
  assertSameOrigin,
  createAdminSession,
  getAdminSession,
  issueCsrfToken,
  revokeAdminSession,
} from "@/lib/admin-auth.server";

function request(headers: Record<string, string> = {}) {
  return new Request("https://nivabha.example/api/auth/session", { method: "POST", headers });
}

describe("admin authentication boundary", () => {
  beforeEach(() => {
    process.env["SITE_URL"] = "https://nivabha.example";
    process.env["ADMIN_EMAILS"] = "admin@example.com";
    firebase.verifyIdToken.mockReset();
    firebase.getUser.mockReset();
    firebase.getFirestore.mockReset();
  });

  afterEach(() => {
    delete process.env["SITE_URL"];
    delete process.env["ADMIN_EMAILS"];
    delete process.env["VERCEL"];
  });

  it("rejects a cross-origin mutation even with a session cookie", () => {
    expect(() => assertSameOrigin(request({ Origin: "https://attacker.example" }))).toThrow();
    expect(() => assertSameOrigin(request({ Origin: "https://nivabha.example" }))).not.toThrow();
  });

  it("requires a matching CSRF token for session creation", () => {
    const { token, setCookie } = issueCsrfToken();
    expect(setCookie).toContain("HttpOnly");
    expect(setCookie).toContain("Secure");
    expect(() =>
      assertCsrfToken(request({ Cookie: setCookie.split(";")[0]!, "X-CSRF-Token": "wrong" })),
    ).toThrow();
    expect(() =>
      assertCsrfToken(request({ Cookie: setCookie.split(";")[0]!, "X-CSRF-Token": token })),
    ).not.toThrow();
  });

  it("sets Secure on production cookies before admin setup is complete", () => {
    delete process.env["SITE_URL"];
    process.env["VERCEL"] = "1";
    expect(issueCsrfToken().setCookie).toContain("Secure");
    delete process.env["VERCEL"];
    expect(issueCsrfToken(request()).setCookie).toContain("Secure");
  });

  it("denies access when the admin email allowlist is absent", async () => {
    delete process.env["ADMIN_EMAILS"];
    expect(await getAdminSession(request())).toBeNull();
    await expect(createAdminSession(request(), "token")).rejects.toMatchObject({ status: 503 });
  });

  it("rejects a Firebase token signed in with a non-Google provider", async () => {
    firebase.verifyIdToken.mockResolvedValue({
      uid: "user-1",
      email: "admin@example.com",
      email_verified: true,
      auth_time: Math.floor(Date.now() / 1000),
      firebase: { sign_in_provider: "password" },
    });
    const { token, setCookie } = issueCsrfToken();
    await expect(
      createAdminSession(
        request({
          Origin: "https://nivabha.example",
          Cookie: setCookie.split(";")[0]!,
          "X-CSRF-Token": token,
        }),
        "firebase-id-token",
      ),
    ).rejects.toMatchObject({ status: 403 });
    expect(firebase.getUser).not.toHaveBeenCalled();
    expect(firebase.getFirestore).not.toHaveBeenCalled();
  });

  it("does not issue a session after token revocation in the same second", async () => {
    const nowSecond = Math.floor(Date.now() / 1000);
    firebase.verifyIdToken.mockResolvedValue({
      uid: "user-1",
      email: "admin@example.com",
      email_verified: true,
      auth_time: nowSecond,
      firebase: { sign_in_provider: "google.com" },
    });
    firebase.getUser.mockResolvedValue({
      disabled: false,
      emailVerified: true,
      email: "admin@example.com",
      tokensValidAfterTime: new Date(nowSecond * 1000).toUTCString(),
    });
    const { token, setCookie } = issueCsrfToken();
    await expect(
      createAdminSession(
        request({
          Origin: "https://nivabha.example",
          Cookie: setCookie.split(";")[0]!,
          "X-CSRF-Token": token,
        }),
        "firebase-id-token",
      ),
    ).rejects.toMatchObject({ status: 403 });
    expect(firebase.getFirestore).not.toHaveBeenCalled();
  });

  it("stores an opaque session and deletes it on logout", async () => {
    firebase.verifyIdToken.mockResolvedValue({
      uid: "user-1",
      email: "admin@example.com",
      email_verified: true,
      auth_time: Math.floor(Date.now() / 1000),
      firebase: { sign_in_provider: "google.com" },
    });
    firebase.getUser.mockResolvedValue({
      disabled: false,
      emailVerified: true,
      email: "admin@example.com",
      displayName: "Site Admin",
    });
    let record: Record<string, unknown> | undefined;
    let exists = false;
    const set = vi.fn(async (value: Record<string, unknown>) => {
      record = value;
      exists = true;
    });
    const remove = vi.fn(async () => {
      exists = false;
    });
    firebase.getFirestore.mockReturnValue({
      collection: () => ({
        doc: () => ({
          set,
          delete: remove,
          get: async () => ({ exists, data: () => record }),
        }),
      }),
    });

    const { token, setCookie: csrfCookie } = issueCsrfToken();
    const headers = {
      Origin: "https://nivabha.example",
      Cookie: csrfCookie.split(";")[0]!,
      "X-CSRF-Token": token,
    };
    const sessionCookie = await createAdminSession(request(headers), "firebase-id-token");
    expect(sessionCookie).toContain("nivabha_admin=");
    expect(sessionCookie).toContain("HttpOnly");
    expect(sessionCookie).toContain("Secure");
    expect(set).toHaveBeenCalledOnce();

    const withSession = request({ Cookie: sessionCookie.split(";")[0]! });
    expect(await getAdminSession(withSession)).toMatchObject({ email: "admin@example.com" });

    firebase.getUser.mockResolvedValue({
      disabled: false,
      emailVerified: true,
      email: "admin@example.com",
      tokensValidAfterTime: new Date(Number(record?.["createdAt"]) - 5_000).toUTCString(),
    });
    expect(await getAdminSession(withSession)).toMatchObject({ email: "admin@example.com" });

    // Firebase reports revocation at second precision. A session created in
    // the same second must be invalidated, including its subsecond remainder.
    firebase.getUser.mockResolvedValue({
      disabled: false,
      emailVerified: true,
      email: "admin@example.com",
      tokensValidAfterTime: new Date(
        Math.floor(Number(record?.["createdAt"]) / 1000) * 1000,
      ).toUTCString(),
    });
    expect(await getAdminSession(withSession)).toBeNull();

    const logout = request({
      ...headers,
      Cookie: `${csrfCookie.split(";")[0]}; ${sessionCookie.split(";")[0]}`,
    });
    expect(await revokeAdminSession(logout)).toContain("Max-Age=0");
    expect(remove).toHaveBeenCalledOnce();
    expect(await getAdminSession(withSession)).toBeNull();
  });
});
