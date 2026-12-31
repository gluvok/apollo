import { createEnv } from "@t3-oss/env-nextjs";
import * as z from "zod";

const siteUrl = z.string().trim().pipe(z.url({ protocol: /^https?$/ }));

export const env = createEnv({
  server: {
    SPLITFORMS_ACCESS_KEY: z.string().trim().min(1),
  },
  client: {
    // Canonical, sitemap and share-image URLs are baked in at build time, so production needs it.
    NEXT_PUBLIC_SITE_URL: process.env.NODE_ENV === "production" ? siteUrl : siteUrl.optional(),
  },
  experimental__runtimeEnv: {
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  },
  emptyStringAsUndefined: true,
  skipValidation:
    process.env.SKIP_ENV_VALIDATION === "true" ||
    process.env.SKIP_ENV_VALIDATION === "1",
});
