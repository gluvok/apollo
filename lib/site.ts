import { env } from "./env";

export const SITE_NAME = "Mesto Automations";
export const SITE_TITLE = "Mesto Automations | Offline Automated Weighbridge Systems";
export const SITE_DESCRIPTION =
  "Unmanned weighbridge automation that runs fully offline on one bridge or multi-bridge LAN, reusing existing IP cameras, platforms, and load cells.";
export const CONTENT_LAST_UPDATED = "2026-12-27";

export function getSiteUrl(rawUrl = env.NEXT_PUBLIC_SITE_URL): string {
  return (rawUrl ?? "http://localhost:3000").replace(/\/+$/, "");
}

export const SITE_URL = getSiteUrl();
export const CONTACT_EMAIL = "info@mestoautomations.com";
