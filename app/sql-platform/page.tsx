import type { Metadata } from "next";
import Image from "next/image";
import DocumentViewer from "./DocumentViewer";
import styles from "./page.module.css";
import { getSiteOrigin } from "../site-url";
import ContactSocials from "../ContactSocials";

const title = "Онлайн-платформа для изучения SQL | Александр Чепрасов";
const description = "Дипломный проект Александра Чепрасова — онлайн-платформа для изучения SQL, успешно внедрённая в Иркутском авиационном техникуме.";

export async function generateMetadata(): Promise<Metadata> {
  const canonical = `${await getSiteOrigin()}/sql-platform/`;

  return {
    title,
    description,
    alternates: { canonical },
    keywords: ["изучение SQL", "онлайн-платформа SQL", "дипломный проект", "Иркутский авиационный техникум"],
    robots: { index: true, follow: true },
    openGraph: { type: "article", title, description, url: canonical, siteName: "Александр Чепрасов", locale: "ru_RU", images: [] },
    twitter: { card: "summary", title, description, images: [] },
  };
}

export default function SqlPlatformProjectPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Онлайн-платформа для изучения SQL",
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web",
    inLanguage: "ru-RU",
    description: "Онлайн-платформа для изучения SQL, созданная как дипломный проект и внедрённая в Иркутском авиационном техникуме.",
    creator: { "@type": "Person", name: "Александр Чепрасов" },
    provider: { "@type": "EducationalOrganization", name: "Иркутский авиационный техникум", url: "https://irkat.ru/" },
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
        <p className={styles.eyebrow}>ОБУЧЕНИЕ · ВЕБ-ПРИЛОЖЕНИЕ</p>
        <div className={styles.titleRow}>
          <Image className={styles.titleIcon} src="/assets/sql-platform/sql-platform.png" width={80} height={80} alt="" priority />
          <h1>Онлайн-платформа для изучения SQL</h1>
        </div>

        <section aria-label="Документы проекта"><DocumentViewer /></section>

        <section className={styles.about} aria-labelledby="about-title">
          <p className={styles.sectionNumber}>01</p>
          <div>
            <h2 id="about-title">О проекте</h2>
            <p>Онлайн-платформа для изучения SQL создана <strong>в рамках дипломной работы</strong>. Проект помогает выстроить понятный путь от освоения синтаксиса до практики работы с запросами к базам данных.</p>
            <p>Платформа была <strong>успешно внедрена в Иркутском авиационном техникуме</strong>. Решение соответствует требованиям заказчика и используется в образовательном учреждении.</p>
            <div className={styles.contactActions}>
              <a className={styles.contactLink} href="mailto:work@alexandercheprasov.aleeas.com?subject=%D0%A1%D0%BE%D1%82%D1%80%D1%83%D0%B4%D0%BD%D0%B8%D1%87%D0%B5%D1%81%D1%82%D0%B2%D0%BE%20%D0%BF%D0%BE%20SQL-%D0%BF%D0%BB%D0%B0%D1%82%D1%84%D0%BE%D1%80%D0%BC%D0%B5">Обсудить сотрудничество <span>→</span></a>
              <ContactSocials />
            </div>
          </div>
        </section>

        <section className={styles.team} aria-labelledby="team-title">
          <p className={styles.sectionNumber}>02</p>
          <div>
            <h2 id="team-title">Создано вместе</h2>
            <div className={styles.teamList}>
              <a className={styles.person} href="https://irkat.ru/" target="_blank" rel="noopener noreferrer" aria-label="Иркутский авиационный техникум">
                <Image src="/assets/sql-platform/irkutsk-aviation-college-logo.png" width={128} height={128} alt="Логотип Иркутского авиационного техникума" />
                <div><h3>Иркутский авиационный техникум</h3><p>Заказчик</p></div>
              </a>
            </div>
          </div>
        </section>
      </article>

      <footer className={styles.footer}><span>© 2026 Александр Чепрасов. Все права защищены.</span><a href="/">Alexander Cheprasov</a></footer>
    </main>
  );
}
