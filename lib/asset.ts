/**
 * GitHub Pages serves a project site from a sub-path
 * (`<user>.github.io/<repo>`), so every absolute URL in the markup needs
 * that prefix. Next applies `basePath` to its own bundles, to `next/link`
 * and to metadata automatically — but not to a plain `<img src>`, so all
 * of ours are routed through here.
 *
 * The value is inlined at build time by a textual substitution, so the
 * full `process.env.NEXT_PUBLIC_BASE_PATH` expression has to appear
 * literally below. Unset (local dev, root-domain hosting) means "/".
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const asset = (path: string) => `${basePath}${path}`;
