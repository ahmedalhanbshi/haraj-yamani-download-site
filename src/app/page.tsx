import Image from "next/image";
import Link from "next/link";
import styles from "./store.module.css";
import { homeSiteRelease as appRelease } from "@/config/app-release";
import { AndroidIcon, DownloadIcon, FilterIcon, MapPinIcon, PlusIcon, SearchIcon, ShieldCheckIcon, PhotosIcon } from "@/components/icons";

const previews = [
  { title: "تصفّح السوق", subtitle: "الأقسام والإعلانات في مكان واحد", src: "/previews/home.png" },
  { title: "اعثر على ما تبحث عنه", subtitle: "بحث وفلاتر حسب القسم والموقع", src: "/previews/search.png" },
  { title: "اعرض ما تبيعه", subtitle: "أضف إعلانك وصور المنتج", src: "/previews/create.png" },
];
const features = [
  { title: "كل ما تحتاجه في سوق واحد", text: "سيارات، عقارات، أجهزة، أثاث، خدمات والمزيد.", icon: <SearchIcon /> },
  { title: "ابحث في منطقتك", text: "تصفّح الإعلانات حسب المحافظة والقسم والسعر.", icon: <MapPinIcon /> },
  { title: "أضف إعلانك بسهولة", text: "صف منتجك وأضف صوره والسعر ووسيلة التواصل.", icon: <PlusIcon /> },
  { title: "تفاصيل واضحة", text: "اطّلع على الصور ومعلومات الإعلان قبل التواصل مع البائع.", icon: <PhotosIcon /> },
  { title: "فلترة وفرز", text: "ضيّق نتائج البحث لتصل إلى الإعلان المناسب.", icon: <FilterIcon /> },
  { title: "تحديثات من التطبيق", text: "تحقّق من توفر إصدار جديد وثبّته دون العودة إلى الموقع.", icon: <DownloadIcon /> },
];
export default function Home() {
  return (
    <main className={styles.page}>
      <header className={styles.topbar}>
        <div className={styles.shell}>
          <span className={styles.eyebrow}>الموقع الرسمي للتطبيق</span>
          <nav aria-label="روابط سريعة"><a href="#features">المزايا</a><Link href={appRelease.installPath}>التثبيت</Link></nav>
        </div>
      </header>

      <div className={styles.shell}>
        <section className={styles.hero} aria-labelledby="app-title">
          <Image src="/brand/icon-maskable-512.png" alt="شعار حراج يمني" width={128} height={128} priority className={styles.appIcon} />
          <div className={styles.heroCopy}>
            <p className={styles.category}>تسوّق · إعلانات مبوبة</p>
            <h1 id="app-title">{appRelease.appName}</h1>
            <p className={styles.tagline}>سوقك اليمني، أينما كنت.</p>
            <a className={styles.download} href={appRelease.apkDownloadPath}><DownloadIcon width={21} height={21} /> تحميل التطبيق</a>
            <p className={styles.platform}><AndroidIcon width={16} height={16} /> Android <span>·</span> تحميل مباشر</p>
          </div>
        </section>
        <dl className={styles.stats}>
          <div><dt>الإصدار</dt><dd dir="ltr">{appRelease.versionName}</dd></div>
          <div><dt>الحجم</dt><dd dir="ltr">{appRelease.apkSize}</dd></div>
          <div><dt>التوافق</dt><dd dir="ltr">Android 7+</dd></div>
          <div><dt>التصنيف</dt><dd>تسوّق</dd></div>
        </dl>

        <section className={styles.gallery} aria-labelledby="gallery-title">
          <div className={styles.heading}><h2 id="gallery-title">لمحة من التطبيق</h2><span>معاينة ببيانات تجريبية</span></div>
          <div className={styles.galleryRail} tabIndex={0} aria-label="صور واجهات حراج يمني، مرّر للمزيد">
            {previews.map((p, i) => (
              <figure key={p.src} className={styles.preview} data-index={i}>
                <figcaption><h3>{p.title}</h3><p>{p.subtitle}</p></figcaption>
                <div className={styles.screen}><Image src={p.src} alt={p.title + " في واجهة التطبيق"} width={780} height={1688} sizes="(max-width: 640px) 240px, 290px" unoptimized /></div>
              </figure>
            ))}
          </div>
          <p className={styles.galleryHint}>مرّر لمشاهدة الواجهات</p>
        </section>

        <section className={styles.section} aria-labelledby="description-title">
          <h2 id="description-title">عن التطبيق</h2>
          <p className={styles.description}>حراج يمني يجمع البائع والمشتري في منصة عربية للإعلانات المبوبة. ابحث عما تحتاجه، تصفّح الإعلانات حسب موقعك، أو اعرض منتجاتك وخدماتك وتواصل مباشرة مع الطرف الآخر.</p>
          <div className={styles.notice} role="status"><span className={styles.statusDot} /><div><strong>التطبيق الأساسي متاح على شبكة البيت</strong><p>خدمات السوق والتسجيل والدردشة تعمل حاليًا على شبكة البيت المتصلة باللابتوب. زر التحميل ينزّل أحدث نسخة أساسية مباشرة، ولا تعمل الخدمة خارج هذه الشبكة مؤقتًا.</p></div></div>
        </section>
        <section className={styles.section} id="features">
          <h2>مزايا حراج يمني</h2>
          <div className={styles.features}>{features.map(f=><article className={styles.feature} key={f.title}><span className={styles.featureIcon}>{f.icon}</span><div><h3>{f.title}</h3><p>{f.text}</p></div></article>)}</div>
        </section>

        <section className={styles.section} aria-labelledby="install-title">
          <h2 id="install-title">كيف تثبّت التطبيق؟</h2>
          <ol className={styles.steps}>
            <li>اضغط على تحميل التطبيق وانتظر اكتمال التنزيل.</li>
            <li>افتح ملف APK من التنزيلات في هاتفك.</li>
            <li>إذا طلب أندرويد الإذن بالتثبيت من هذا المصدر، امنحه مؤقتًا وأكمل التثبيت.</li>
          </ol>
          <Link className={styles.textLink} href={appRelease.installPath}>عرض تعليمات التثبيت بالتفصيل ←</Link>
        </section>

        <section className={styles.section} aria-labelledby="info-title">
          <h2 id="info-title">معلومات التطبيق</h2>
          <dl className={styles.info}>
            <div><dt>الناشر</dt><dd>حراج يمني</dd></div>
            <div><dt>الإصدار الحالي</dt><dd dir="ltr">{appRelease.versionName}</dd></div>
            <div><dt>اللغة</dt><dd>العربية</dd></div>
            <div><dt>نظام التشغيل</dt><dd>{appRelease.minimumAndroidLabel}</dd></div>
          </dl>
          <div className={styles.safe}><ShieldCheckIcon width={22} height={22} /><p>حمّل التطبيق من الموقع الرسمي فقط، وتحقق من المنتج والبائع قبل الدفع.</p></div>
        </section>

        <footer className={styles.footer}>
          <Image src="/brand/icon-maskable-192.png" alt="" width={44} height={44} />
          <div><strong>حراج يمني</strong><p>جميع الحقوق محفوظة</p></div>
          <nav aria-label="روابط الدعم"><Link href={appRelease.privacyPolicyPath}>الخصوصية</Link><a href={`mailto:${appRelease.contactEmail}`}>تواصل معنا</a></nav>
        </footer>
      </div>
    </main>
  );
}
