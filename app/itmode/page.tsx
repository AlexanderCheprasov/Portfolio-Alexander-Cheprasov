import type { Metadata } from "next";
import Image from "next/image";
import styles from "./page.module.css";
import { getSiteOrigin } from "../site-url";
import ContactSocials from "../ContactSocials";

const title = "ITmode — фокус и сообщество IT-людей | Александр Чепрасов";
const description = "ITmode помогает IT-специалистам удерживать фокус, работать с бинауральными ритмами, участвовать в лигах и отслеживать прогресс.";

export async function generateMetadata(): Promise<Metadata> {
  const canonical = `${await getSiteOrigin()}/itmode`;

  return {
    title,
    description,
    alternates: { canonical },
    keywords: ["ITmode", "фокус", "бинауральные ритмы", "продуктивность", "IT-сообщество"],
    robots: { index: true, follow: true },
    openGraph: { type: "article", title, description, url: canonical, siteName: "Александр Чепрасов", locale: "ru_RU", images: [] },
    twitter: { card: "summary", title, description, images: [] },
  };
}

export default function ItmodeProjectPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "ITmode",
    applicationCategory: "ProductivityApplication",
    operatingSystem: "iOS, Android, macOS, Windows",
    inLanguage: "en",
    url: "https://itmode.app/en/",
    description: "Приложение для фокуса, бинауральных ритмов, лиг и отслеживания прогресса для IT-людей.",
    creator: [
      { "@type": "Person", name: "Александр Чепрасов" },
      { "@type": "Person", name: "Сергей Рожков", url: "https://github.com/rozhkovs" },
    ],
  };

  return (
    <main className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <header className={styles.header}>
        <div className={styles.headerStart}>
          <a className={styles.back} href="/#projects" aria-label="Вернуться к проектам">←</a>
          <a className={styles.brand} href="/">Александр Чепрасов</a>
        </div>
        <a className={styles.resume} href="https://disk.yandex.ru/i/RRSJTdKSwsgKQA?download=1" download target="_blank" rel="noreferrer">Резюме <b>→</b></a>
      </header>

      <article className={styles.article}>
        <p className={styles.eyebrow}>IT-ПРОДУКТ · МОБИЛЬНОЕ ПРИЛОЖЕНИЕ</p>
        <div className={styles.titleRow}>
          <Image className={styles.titleIcon} src="/assets/itmode/itmode-icon.png" width={80} height={80} alt="" priority />
          <h1>ITmode — фокус и сообщество IT-людей</h1>
        </div>

        <section className={styles.videoSection} aria-label="Видео о ITmode">
          <div className={styles.poster}>
            <Image src="/assets/itmode/itmode-focus-people-video-poster.png" alt="Заставка будущего видео о приложении ITmode" fill sizes="(max-width: 700px) 100vw, 680px" priority />
            <span className={styles.play} aria-hidden="true">▶</span>
            <span className={styles.posterLabel}>Видео скоро появится</span>
          </div>
        </section>

        <section className={styles.about} aria-labelledby="about-title">
          <p className={styles.sectionNumber}>01</p>
          <div>
            <h2 id="about-title">О проекте</h2>
            <p>ITmode помогает разработчикам и стартаперам оставаться в фокусе. В приложении можно работать под бинауральные ритмы, видеть, что рядом сосредоточены другие специалисты, и превращать продуктивность в <strong>совместный опыт</strong>.</p>
            <p>Сервис объединяет <strong>режим фокусировки, лиги, знакомства и трекинг прогресса</strong> — чтобы поддерживать концентрацию и двигаться к результату не в одиночку.</p>
            <a className={styles.externalLink} href="https://itmode.app/en/" target="_blank" rel="noreferrer">Открыть ITmode <span>↗</span></a>
            <div className={styles.storeLinks} aria-label="Скачать ITmode">
              <a className={styles.storeLink} href="https://play.google.com/store/apps/details?id=com.rozhkov.itdoo" target="_blank" rel="noopener noreferrer">Google Play <span>↗</span></a>
              <a className={styles.storeLink} href="https://apps.apple.com/en/app/id6759052262" target="_blank" rel="noopener noreferrer">App Store <span>↗</span></a>
            </div>
            <div className={styles.contactActions}>
              <a className={styles.contactLink} href="mailto:work@alexandercheprasov.aleeas.com?subject=%D0%A1%D0%BE%D1%82%D1%80%D1%83%D0%B4%D0%BD%D0%B8%D1%87%D0%B5%D1%81%D1%82%D0%B2%D0%BE%20%D0%BF%D0%BE%20ITmode">Обсудить сотрудничество <span>→</span></a>
              <ContactSocials />
            </div>
          </div>
        </section>

        <section className={styles.team} aria-labelledby="team-title">
          <p className={styles.sectionNumber}>02</p>
          <div>
            <h2 id="team-title">Создано вместе</h2>
            <div className={styles.teamList}>
              <a className={styles.person} href="https://github.com/rozhkovs" target="_blank" rel="noopener noreferrer" aria-label="Сергей Рожков на GitHub">
                <Image src="/assets/itmode/portrait-sergey-rozhkov.png" width={128} height={128} alt="Сергей Рожков" />
                <div><h3>Сергей Рожков</h3><p>Основатель</p></div>
              </a>
            </div>
          </div>
        </section>
      </article>

      <footer className={styles.footer}><span>© 2026 Александр Чепрасов. Все права защищены.</span><a href="/">Alexander Cheprasov</a></footer>
    </main>
  );
}
