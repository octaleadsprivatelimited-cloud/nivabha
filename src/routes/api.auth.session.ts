import { createFileRoute } from "@tanstack/react-router";
import { createAdminSession } from "@/lib/admin-auth.server";

export const Route = createFileRoute("/api/auth/session")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (!request.headers.get("content-type")?.startsWith("application/json")) {
          return new Response("Expected JSON", { status: 415 });
        }
        if (Number(request.headers.get("content-length") ?? 0) > 16_384) {
          return new Response("Request too large", { status: 413 });
        }
        let idToken: unknown;
        try {
          ({ idToken } = await request.json());
        } catch {
          return new Response("Invalid JSON", { status: 400 });
        }
        if (typeof idToken !== "string" || idToken.length < 100 || idToken.length > 16_000) {
          return new Response("Invalid token", { status: 400 });
        }
        try {
          const setCookie = await createAdminSession(request, idToken);
          return new Response(null, {
            status: 204,
            headers: { "Cache-Control": "no-store", "Set-Cookie": setCookie },
          });
        } catch (error) {
          if (error instanceof Response) return error;
          return new Response("Sign-in is temporarily unavailable", { status: 503 });
        }
      },
    },
  },
});
