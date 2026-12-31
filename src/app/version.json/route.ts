import { NextResponse } from "next/server";
import { appRelease } from "@/config/app-release";

export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json({
    version_name: appRelease.versionName,
    version_code: appRelease.versionCode,
    package_name: appRelease.packageName,
    channel: appRelease.channel,
    sha256: appRelease.sha256,
    apk_bytes: appRelease.apkBytes,
    minimum_android: appRelease.minimumAndroid,
    apk_size: appRelease.apkSize,
    download_url: appRelease.apkDownloadUrl,
    force_update: false,
    release_notes: [...appRelease.releaseNotes],
  }, { headers: { "Cache-Control": "no-store, no-cache, must-revalidate" } });
}
