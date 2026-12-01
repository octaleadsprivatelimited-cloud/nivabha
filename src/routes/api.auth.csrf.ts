import { createFileRoute } from "@tanstack/react-router";
import { issueCsrfToken } from "@/lib/admin-auth.server";

export const Route = createFileRoute("/api/auth/csrf")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const { token, setCookie } = issueCsrfToken(request);
        return Response.json(
          { token },
          {
            headers: { "Cache-Control": "no-store", "Set-Cookie": setCookie },
          },
        );
      },
    },
  },
});
