import { appRelease } from "@/config/app-release";

export const dynamic = "force-dynamic";

export function GET() {
  // Let the browser download directly from the immutable release asset.
  // This preserves range/resume and avoids proxying large APKs through Vercel.
  return new Response(null, {
    status: 307,
    headers: {
      location: appRelease.apkDownloadUrl,
      "cache-control": "no-store, no-cache, must-revalidate",
    },
  });
}