import { homeSiteRelease as appRelease } from "@/config/app-release";

export const dynamic = "force-dynamic";

export function GET() {
  // Browser downloads directly from the private home server; no public tunnel.
  return new Response(null, {
    status: 307,
    headers: {
      location: appRelease.apkDownloadUrl,
      "cache-control": "no-store, no-cache, must-revalidate",
    },
  });
}