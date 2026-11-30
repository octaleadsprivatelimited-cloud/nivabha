import { createFileRoute } from "@tanstack/react-router";
import { revokeAdminSession } from "@/lib/admin-auth.server";

export const Route = createFileRoute("/api/auth/logout")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const setCookie = await revokeAdminSession(request);
          return new Response(null, {
            status: 204,
            headers: { "Cache-Control": "no-store", "Set-Cookie": setCookie },
          });
        } catch (error) {
          if (error instanceof Response) return error;
          return new Response("Sign-out is temporarily unavailable", { status: 503 });
        }
      },
    },
  },
});
