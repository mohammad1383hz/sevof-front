/** The public address of this front-end, for canonical links and share previews. Set VITE_SITE_URL when it moves. */
export const SITE_URL: string = (import.meta.env.VITE_SITE_URL || "https://app.sevof.com").replace(/\/$/, "");
