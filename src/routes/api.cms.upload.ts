import { randomUUID } from "node:crypto";
import { createFileRoute } from "@tanstack/react-router";
import { getDownloadURL } from "firebase-admin/storage";

import { assertSameOrigin, requireAdmin } from "@/lib/admin-auth.server";
import { getFirebaseStorage } from "@/lib/firebase-admin.server";

const MAX_BYTES = 4 * 1024 * 1024;

function imageType(bytes: Uint8Array): { type: string; extension: string } | null {
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return { type: "image/jpeg", extension: "jpg" };
  }
  if (bytes.length >= 8 && [137, 80, 78, 71, 13, 10, 26, 10].every((n, i) => bytes[i] === n)) {
    return { type: "image/png", extension: "png" };
  }
  if (
    bytes.length >= 12 &&
    String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" &&
    String.fromCharCode(...bytes.slice(8, 12)) === "WEBP"
  ) {
    return { type: "image/webp", extension: "webp" };
  }
  if (bytes.length >= 12 && String.fromCharCode(...bytes.slice(4, 12)) === "ftypavif") {
    return { type: "image/avif", extension: "avif" };
  }
  return null;
}

export const Route = createFileRoute("/api/cms/upload")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          await requireAdmin(request);
          assertSameOrigin(request);
          if (Number(request.headers.get("content-length") ?? 0) > MAX_BYTES + 100_000) {
            return new Response("Image exceeds 4 MB", { status: 413 });
          }
          const form = await request.formData();
          const image = form.get("image");
          if (!(image instanceof File) || image.size === 0 || image.size > MAX_BYTES) {
            return new Response("Choose an image up to 4 MB", { status: 400 });
          }
          const bytes = new Uint8Array(await image.arrayBuffer());
          const detected = imageType(bytes);
          if (!detected || image.type !== detected.type) {
            return new Response("Upload a JPEG, PNG, WebP, or AVIF image", { status: 415 });
          }
          const file = getFirebaseStorage()
            .bucket()
            .file(`cms/${randomUUID()}.${detected.extension}`);
          await file.save(Buffer.from(bytes), {
            contentType: detected.type,
            resumable: false,
            metadata: { cacheControl: "public, max-age=31536000, immutable" },
          });
          const url = await getDownloadURL(file);
          return Response.json({ url }, { headers: { "Cache-Control": "no-store" } });
        } catch (error) {
          if (error instanceof Response) return error;
          console.error("CMS upload failed", error);
          return new Response("Image upload failed", { status: 503 });
        }
      },
    },
  },
});
