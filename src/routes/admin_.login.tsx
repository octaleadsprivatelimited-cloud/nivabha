import { createFileRoute } from "@tanstack/react-router";
import { getApp, getApps, initializeApp } from "firebase/app";
import {
  GoogleAuthProvider,
  inMemoryPersistence,
  getAuth,
  setPersistence,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { useState } from "react";

export const Route = createFileRoute("/admin_/login")({
  head: () => ({
    meta: [{ title: "Admin sign in | NIVABHA" }, { name: "robots", content: "noindex,nofollow" }],
  }),
  component: AdminLogin,
});

function firebaseAuth() {
  const apiKey = import.meta.env["VITE_FIREBASE_API_KEY"];
  const authDomain = import.meta.env["VITE_FIREBASE_AUTH_DOMAIN"];
  const projectId = import.meta.env["VITE_FIREBASE_PROJECT_ID"];
  const appId = import.meta.env["VITE_FIREBASE_APP_ID"];
  if (!apiKey || !authDomain || !projectId || !appId) {
    throw new Error("Admin sign-in is not configured yet.");
  }
  const app = getApps().length ? getApp() : initializeApp({ apiKey, authDomain, projectId, appId });
  return getAuth(app);
}

function AdminLogin() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function handleGoogleSignIn() {
    setPending(true);
    setError("");
    try {
      const auth = firebaseAuth();
      await setPersistence(auth, inMemoryPersistence);
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      const result = await signInWithPopup(auth, provider);
      let sessionCreated = false;
      try {
        const csrfResponse = await fetch("/api/auth/csrf", {
          credentials: "same-origin",
          cache: "no-store",
        });
        if (!csrfResponse.ok) throw new Error("Unable to start a secure sign-in.");
        const { token } = (await csrfResponse.json()) as { token: string };
        const sessionResponse = await fetch("/api/auth/session", {
          method: "POST",
          credentials: "same-origin",
          headers: { "Content-Type": "application/json", "X-CSRF-Token": token },
          body: JSON.stringify({ idToken: await result.user.getIdToken() }),
        });
        if (sessionResponse.status === 403)
          throw new Error("This Google account does not have admin access.");
        if (sessionResponse.status === 503) throw new Error("Admin sign-in is not configured yet.");
        if (!sessionResponse.ok)
          throw new Error("Sign-in could not be completed. Please try again.");
        sessionCreated = true;
      } finally {
        // The admin uses a server-side session, so no Firebase token remains in browser storage.
        await signOut(auth).catch(() => undefined);
      }
      if (sessionCreated) window.location.assign("/admin");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Sign-in failed. Please try again.");
      setPending(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-20">
      <div className="w-full max-w-md border border-border bg-card p-8 shadow-2xl sm:p-10">
        <p className="eyebrow">NIVABHA CMS</p>
        <h1 className="mt-4 text-4xl text-foreground">Admin sign in</h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          Continue with the Google account authorized to manage this site.
        </p>
        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={pending}
          className="mt-8 flex min-h-12 w-full items-center justify-center gap-3 rounded-sm border border-primary bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/85 disabled:cursor-wait disabled:opacity-60"
        >
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 48 48">
            <path
              fill="#EA4335"
              d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
            />
            <path
              fill="#4285F4"
              d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.25 5.48-4.74 7.18l7.73 6C44.44 38.03 46.98 31.68 46.98 24.55z"
            />
            <path
              fill="#FBBC05"
              d="M10.53 28.59A14.41 14.41 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.85 23.85 0 0 0 0 24c0 3.87.92 7.5 2.56 10.78l7.97-6.19z"
            />
            <path
              fill="#34A853"
              d="M24 48c6.48 0 11.93-2.13 15.92-5.8l-7.73-6c-2.15 1.45-4.92 2.3-8.19 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.97 6.19C6.51 42.62 14.62 48 24 48z"
            />
          </svg>
          {pending ? "Signing in…" : "Continue with Google"}
        </button>
        {error && (
          <p role="alert" className="mt-5 text-sm text-red-400">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
