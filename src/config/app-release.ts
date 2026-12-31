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
  versionName: "1.0.19",
  versionCode: 20,
  apkSize: "64.8 MB",
  apkBytes: 67918404,
  sha256: "8db287b7f12e14e4b6605f75f1da7dcf1eea3f5e23b9dcd44acff2e10f9d43eb",
  releaseNotes: [
    "إصلاح غياب إشعارات أندرويد بسبب حذف مورد أيقونة التنبيه أثناء البناء.",
    "قناة مستقلة للرسائل وتنبيهات الحسابات المحفوظة أثناء فتح التطبيق.",
    "زر لاختبار وصول إشعار الجوال من إعدادات الإشعارات.",
  ],
  apkDownloadUrl: "http://192.168.8.143:8787/download-preview",
} as const;
