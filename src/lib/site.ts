const explicitOrigin = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteOrigin = explicitOrigin
  ? new URL(explicitOrigin).origin
  : productionHost ? new URL(`https://${productionHost}`).origin : undefined;

export const siteIndexable = Boolean(siteOrigin && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production"));
