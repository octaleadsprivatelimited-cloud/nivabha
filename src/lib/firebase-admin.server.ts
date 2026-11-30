import { applicationDefault, cert, getApps, initializeApp, type App } from "firebase-admin/app";
import { getAuth, type Auth } from "firebase-admin/auth";
import { getFirestore as getAdminFirestore, type Firestore } from "firebase-admin/firestore";
import { getStorage, type Storage } from "firebase-admin/storage";

export function isFirebaseConfigured(): boolean {
  return Boolean(
    process.env["FIREBASE_PROJECT_ID"] &&
    (process.env["FIREBASE_SERVICE_ACCOUNT_JSON"] ||
      (process.env["FIREBASE_CLIENT_EMAIL"] && process.env["FIREBASE_PRIVATE_KEY"]) ||
      process.env["GOOGLE_APPLICATION_CREDENTIALS"] ||
      process.env["FIRESTORE_EMULATOR_HOST"]),
  );
}

function getFirebaseAdminApp(): App {
  const existing = getApps()[0];
  if (existing) return existing;
  if (!isFirebaseConfigured()) {
    throw new Error(
      "Firebase is not configured. Set the server-side Firebase environment variables.",
    );
  }

  const projectId = process.env["FIREBASE_PROJECT_ID"]!;
  const serviceAccountJson = process.env["FIREBASE_SERVICE_ACCOUNT_JSON"];
  let credential;

  if (serviceAccountJson) {
    let parsed: { project_id?: string; client_email?: string; private_key?: string };
    try {
      parsed = JSON.parse(serviceAccountJson) as typeof parsed;
    } catch {
      throw new Error("FIREBASE_SERVICE_ACCOUNT_JSON is invalid JSON.");
    }
    if (!parsed.client_email || !parsed.private_key) {
      throw new Error("FIREBASE_SERVICE_ACCOUNT_JSON is missing its service account keys.");
    }
    credential = cert({
      projectId: parsed.project_id || projectId,
      clientEmail: parsed.client_email,
      privateKey: parsed.private_key,
    });
  } else if (process.env["FIREBASE_CLIENT_EMAIL"] && process.env["FIREBASE_PRIVATE_KEY"]) {
    credential = cert({
      projectId,
      clientEmail: process.env["FIREBASE_CLIENT_EMAIL"],
      privateKey: process.env["FIREBASE_PRIVATE_KEY"].replace(/\\n/g, "\n"),
    });
  } else {
    credential = applicationDefault();
  }

  return initializeApp({
    projectId,
    credential,
    ...(process.env["FIREBASE_STORAGE_BUCKET"]
      ? { storageBucket: process.env["FIREBASE_STORAGE_BUCKET"] }
      : {}),
  });
}

export function getFirestoreDb(): Firestore {
  return getAdminFirestore(getFirebaseAdminApp());
}

// Kept as the short name used by auth and CMS modules.
export const getFirestore = getFirestoreDb;

export function getFirebaseAuth(): Auth {
  return getAuth(getFirebaseAdminApp());
}

export function getFirebaseStorage(): Storage {
  if (!process.env["FIREBASE_STORAGE_BUCKET"]) {
    throw new Error("FIREBASE_STORAGE_BUCKET is not configured.");
  }
  return getStorage(getFirebaseAdminApp());
}
import "@tanstack/react-start/server-only";
