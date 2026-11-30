import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  server: { port: 3000 },
  ssr: {
    // Firebase Admin and Firestore use CommonJS runtime paths (__dirname).
    // Keep them as Node packages in Vercel rather than folding them into ESM chunks.
    external: ["firebase-admin", "@google-cloud/firestore", "@google-cloud/firestore-api"],
  },
  plugins: [
    tanstackStart({ server: { entry: "./server.ts" } }),
    nitro({
      defaultPreset: "vercel",
      // Nitro rebuilds Vite's SSR output; trace Firebase's Node packages into
      // the Vercel function instead of bundling their CommonJS code as ESM.
      traceDeps: ["firebase-admin*", "@google-cloud/firestore*", "@google-cloud/storage*"],
    }),
    react(),
    tailwindcss(),
    tsconfigPaths(),
  ],
});
