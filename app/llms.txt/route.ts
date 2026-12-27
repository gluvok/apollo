import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export function GET() {
  const body = `# ${SITE_NAME}

> ${SITE_DESCRIPTION}

## Overview

${SITE_NAME} provides unmanned weighbridge automation retrofits for industrial sites. Most deployments go live in about 4 hours without replacing existing weighbridge platforms, load cells, indicators, or compatible IP cameras.

## Verified Capabilities

- Runs fully offline on a single standalone weighbridge or across multiple weighbridges connected over a local LAN.
- Stores 100,000+ weighment slips locally on each DIN-rail edge gateway with no cloud subscription required.
- Reuses existing RTSP or ONVIF IP cameras directly, adding new ANPR angles only where needed.
- Supports all major load cell and indicator manufacturers (including Avery, Mettler Toledo, and Rice Lake) with serial or Ethernet output.
- Pairs front and rear plate reads with dual-angle camera captures and signs each weighment record with a SHA-256 hash.
- Typical weighment turnaround is about 10 seconds per truck; slip logs automatically on a stable reading.
- Optional REST API and scheduled CSV export let sites pull records into existing software when needed.
- No per-site software licence fee.
- Sample weighment slip PDF on the landing page is currently a blank placeholder file.

## Pages & Sections

- [Home](${SITE_URL}/): Overview and live animated lane schematic
- [How it works](${SITE_URL}/#how-it-works): Manual weighbridge versus ${SITE_NAME} comparison
- [Sample slip](${SITE_URL}/#proof): Sample SHA-256 signed digital weighment record
- [Retrofit](${SITE_URL}/#retrofit): 3-step 4-hour retrofit process
- [Yard features](${SITE_URL}/#features): Offline LAN topology and existing IP camera reuse
- [Book a demo](${SITE_URL}/#contact): 4-hour deck pilot inquiry form
- [FAQ](${SITE_URL}/#faq): Hardware reuse, offline LAN, exports, integrity, and licensing
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
