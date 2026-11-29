import type { Metadata } from "next";
import Image from "next/image";
import SiteScrollPlayer from "./SiteScrollPlayer";
import styles from "./page.module.css";
import { getSiteOrigin } from "../site-url";
import ContactSocials from "../ContactSocials";

const title = "МИЛЬЁН — бизнес-клуб ИРНИТУ | Александр Чепрасов";
const description = "МИЛЬЁН — студенческий бизнес-клуб ИРНИТУ: сообщество для первых проектов, команд, менторства и предпринимательского роста.";

export async function generateMetadata(): Promise<Metadata> {
  const canonical = `${await getSiteOrigin()}/million38/`;

  return {
    title,
    description,
    alternates: { canonical },
    keywords: ["МИЛЬЁН", "бизнес-клуб ИРНИТУ", "студенческий бизнес-клуб", "предпринимательство", "Иркутск"],
    robots: { index: true, follow: true },
    openGraph: { type: "article", title, description, url: canonical, siteName: "Александр Чепрасов", locale: "ru_RU", images: [] },
    twitter: { card: "summary", title, description, images: [] },
  };
}

export default function MillionProjectPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "МИЛЬЁН",
    alternateName: "Бизнес-клуб ИРНИТУ",
    url: "https://million38.ru/",
    description: "Студенческий бизнес-клуб для первых проектов, команд и предпринимательского роста.",
    founder: { "@type": "Person", name: "Александр Чепрасов" },
    address: { "@type": "PostalAddress", addressLocality: "Иркутск", addressCountry: "RU" },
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
        <p className={styles.eyebrow}>НЕТВОРКИНГ · СООБЩЕСТВО</p>
        <div className={styles.titleRow}>
          <Image className={styles.titleIcon} src="/assets/million38-icon.png" width={80} height={80} alt="" priority />
          <h1>МИЛЬЁН — бизнес-клуб ИРНИТУ</h1>
        </div>

        <section aria-label="Обзор сайта МИЛЬЁН"><SiteScrollPlayer /></section>

        <section className={styles.about} aria-labelledby="about-title">
          <p className={styles.sectionNumber}>01</p>
          <div>
            <h2 id="about-title">О проекте</h2>
            <p>МИЛЬЁН объединяет студентов-предпринимателей 18–25 лет. Клуб помогает <strong>запустить первые проекты, найти команду и получить поддержку</strong> сообщества, резидентов и менторов.</p>
            <p>В программе — <strong>встречи с предпринимателями, кейс-чемпионаты, воркшопы и живой нетворкинг</strong>. Форматы выстроены так, чтобы безопасно пробовать, ошибаться и расти в среде единомышленников.</p>
            <a className={styles.externalLink} href="https://million38.ru/" target="_blank" rel="noreferrer">Открыть сайт МИЛЬЁН <span>↗</span></a>
            <div className={styles.contactActions}>
              <a className={styles.contactLink} href="mailto:work@alexandercheprasov.aleeas.com?subject=%D0%A1%D0%BE%D1%82%D1%80%D1%83%D0%B4%D0%BD%D0%B8%D1%87%D0%B5%D1%81%D1%82%D0%B2%D0%BE%20%D0%BF%D0%BE%20%D0%BF%D1%80%D0%BE%D0%B5%D0%BA%D1%82%D1%83%20%D0%9C%D0%98%D0%9B%D0%AC%D0%81%D0%9D">Обсудить сотрудничество <span>→</span></a>
              <ContactSocials />
            </div>
          </div>
        </section>

        <section className={styles.team} aria-labelledby="team-title">
          <p className={styles.sectionNumber}>02</p>
          <div>
            <h2 id="team-title">Команда клуба</h2>
            <div className={styles.teamList}>
              <a className={styles.person} href="https://vk.ru/mk5500" target="_blank" rel="noopener noreferrer" aria-label="Екатерина Мальцева во ВКонтакте">
                <Image src="/assets/portrait-ekaterina-maltseva.png" width={112} height={88} alt="" />
                <div><h3>Екатерина Мальцева</h3><p>Организатор мероприятий</p></div>
              </a>
              <a className={styles.person} href="https://vk.ru/dragondaniil" target="_blank" rel="noopener noreferrer" aria-label="Даниил Тугов во ВКонтакте">
                <Image src="/assets/portrait-daniil-tugov.png" width={112} height={88} alt="" />
                <div><h3>Даниил Тугов</h3><p>Техкоординатор</p></div>
              </a>
              <a className={styles.person} href="https://www.istu.edu/" target="_blank" rel="noopener noreferrer" aria-label="Иркутский национальный исследовательский технический университет">
                <Image src="/assets/million38/irkutsk-national-research-technical-university-logo.png" width={128} height={128} alt="Логотип ИРНИТУ" />
                <div><h3>ИРНИТУ</h3><p>Университет-партнёр</p></div>
              </a>
            </div>
          </div>
        </section>
      </article>

      <footer className={styles.footer}><span>© 2026 Александр Чепрасов. Все права защищены.</span><a href="/">Alexander Cheprasov</a></footer>
    </main>
  );
}
