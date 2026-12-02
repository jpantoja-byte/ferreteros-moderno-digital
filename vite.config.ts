// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    server: { entry: "server" },
    // Static SPA output for shared hosting (IONOS): dist/client with _shell.html fallback.
    // Shell is rendered from a non-page mask path so it never collides with the real home page.
    spa: { enabled: true, maskPath: "/?spa-shell" },
    // Home page is prerendered explicitly to dist/client/index.html.
    pages: [{ path: "/", prerender: { enabled: true } }],
    prerender: {
      enabled: true,
      crawlLinks: true,
      // Private/admin pages are client-only; never bake them into static HTML.
      filter: ({ path }: { path: string }) => !path.startsWith("/admin") && !path.startsWith("/reset-password"),
    },
  },
});
