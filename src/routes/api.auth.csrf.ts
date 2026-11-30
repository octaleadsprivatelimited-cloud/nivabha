import { createFileRoute } from "@tanstack/react-router";
import { issueCsrfToken } from "@/lib/admin-auth.server";

export const Route = createFileRoute("/api/auth/csrf")({
  server: {
    handlers: {
      GET: () => {
        const { token, setCookie } = issueCsrfToken();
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
