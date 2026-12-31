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
  versionName: "1.0.15",
  versionCode: 16,
  apkSize: "64.7 MB",
  apkBytes: 67867688,
  sha256: "084280f9ea6c234e549e3c2b9d9701f9ecb0902c778f0ec02771d8a83f61affe",
  releaseNotes: [
    "إتاحة تعديل التعليقات والردود من التطبيق.",
    "الاحتفاظ بالمسودة عند فشل الحفظ ومنع تعديل تعليق الغير.",
    "حماية نافذة التعليقات عند تغيير الحساب.",
  ],
  apkDownloadUrl: "http://192.168.8.143:8787/download-preview",
} as const;
