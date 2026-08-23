/** @type {import('next').NextConfig} */

/* GitHub Pages serves a project site under /<repo>, so the app is built
   with that prefix baked in. The deploy workflow sets this from the
   repository name; a local `next dev`/`next build` leaves it empty and the
   site stays rooted at /. See lib/asset.ts for the matching image prefix. */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig = {
  reactStrictMode: true,
  // Pages has no Node runtime: emit plain HTML/CSS/JS into out/.
  output: "export",
  basePath,
  // The image optimizer needs a server; serve public/ files as they are.
  images: { unoptimized: true },
  // Emit `route/index.html` so paths resolve without a .html suffix.
  trailingSlash: true,
};

export default nextConfig;
