export const appRelease = {
  appName: "حراج يمني",
  appNameLatin: "Haraj Yamani",
  versionName: "1.0.4",
  versionCode: 5,
  apkSize: "64.2 MB",
  apkBytes: 67294132,
  sha256: "9ecbd976be8ba7fe045dede980093b089a768c89637046dcc2aa4771715c2c80",
  packageName: "com.harajyamani.app",
  channel: "direct",
  minimumAndroid: 24,
  minimumAndroidLabel: "Android 7.0 أو أحدث",
  apkDownloadPath: "/download",
  apkDownloadUrl:
    "https://github.com/ahmedalhanbshi/haraj-yamani-download-site/releases/download/v1.0.4-direct.5/haraj-yamani.apk",
  releaseDate: "2026-12-31",
  releaseNotes: [
    "نظام تحديث مباشر داخل تطبيق حراج يمني مع استكمال التنزيل والتحقق من سلامة الملف.",
    "هوية بصرية برتقالية هادئة وتباين أوضح.",
    "التحقق من التحديثات حتى عند توقف خادم السوق مؤقتًا.",
    "الإصدار تجريبي، وخدمات السوق تتطلب إعادة تشغيل الخادم.",
  ],
  contactEmail: "info@harajyamani.com",
  privacyPolicyPath: "/privacy",
  installPath: "/install",
} as const;

export const siteBrand = {
  primaryColor: "#ff751f",
  secondaryColor: "#ad4e3e",
  neutralBackground: "#faf8f5",
} as const;

// The public updater manifest stays on the last public release. The site download
// is the same signed official application, temporarily served only by the owner's LAN.
export const homeSiteRelease = {
  ...appRelease,
  versionName: "1.0.12",
  versionCode: 13,
  apkSize: "64.7 MB",
  apkBytes: 67867692,
  sha256: "b602f3c5e296b7af33330205f1faf72ec7c79cbe4fde78d6b2c0d0a546e953d1",
  releaseNotes: [
    "إصلاح تحميل صفحات الإشعارات القديمة.",
    "تصحيح عداد الإشعارات غير المقروءة.",
    "عزل الإشعارات عند التبديل بين الحسابات.",
  ],
  apkDownloadUrl: "http://192.168.8.143:8787/download-preview",
} as const;
