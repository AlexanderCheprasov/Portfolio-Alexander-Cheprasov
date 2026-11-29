import type { Metadata } from "next";
import Image from "next/image";
import styles from "./page.module.css";
import { getSiteOrigin } from "../../site-url";
import ContactSocials from "../../ContactSocials";

const title = "LifeKPI — система продуктивности | Александр Чепрасов";
const description = "LifeKPI — система продуктивности для целей, задач, привычек и календаря с ИИ-ассистентом. Проект Александра Чепрасова.";

export async function generateMetadata(): Promise<Metadata> {
  const canonical = `${await getSiteOrigin()}/projects/lifekpi/`;

  return {
    title,
    description,
    alternates: { canonical },
    keywords: ["LifeKPI", "система продуктивности", "цели", "задачи", "привычки", "ИИ-ассистент"],
    robots: { index: true, follow: true },
    openGraph: {
      type: "article",
      title,
      description,
      url: canonical,
      siteName: "Александр Чепрасов",
      locale: "ru_RU",
      images: [],
    },
    twitter: {
      card: "summary",
      title,
      description,
      images: [],
    },
  };
}

export default function LifeKpiProjectPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "LifeKPI",
    applicationCategory: "ProductivityApplication",
    operatingSystem: "Web",
    inLanguage: "ru-RU",
    url: "https://lifekpi.ru/",
    description: "Система продуктивности для целей, задач, привычек и планирования с ИИ-ассистентом.",
    creator: { "@type": "Person", name: "Александр Чепрасов" },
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
        <p className={styles.eyebrow}>ПРОДУКТИВНОСТЬ · ВЕБ-ПРИЛОЖЕНИЕ</p>
        <div className={styles.titleRow}>
          <Image className={styles.titleIcon} src="/assets/lifekpi-icon.png" width={80} height={80} alt="" priority />
          <h1>LifeKPI — система продуктивности</h1>
        </div>

        <section className={styles.videoSection} aria-label="Видео о LifeKPI">
          <video className={styles.video} controls preload="metadata" playsInline aria-label="Демонстрация LifeKPI">
            <source src="/assets/lifekpi.webm" type="video/webm" />
            Ваш браузер не поддерживает видео.
          </video>
        </section>

        <section className={styles.about} aria-labelledby="about-title">
          <p className={styles.sectionNumber}>01</p>
          <div>
            <h2 id="about-title">О проекте</h2>
            <p>LifeKPI помогает навести порядок в жизни за несколько минут в день. Пользователь формулирует цели, получает <strong>план с помощью ИИ</strong> и ведёт задачи, привычки и расписание в одном приложении.</p>
            <p>Продукт сводит в единый контур <strong>ежедневные действия и долгосрочные ориентиры</strong>: от списка дел и ритуалов роста до календаря и стратегии. Так проще видеть следующий шаг и измерять личный прогресс.</p>
            <a className={styles.externalLink} href="https://lifekpi.ru/" target="_blank" rel="noreferrer">Открыть LifeKPI <span>↗</span></a>
            <div className={styles.contactActions}>
              <a className={styles.contactLink} href="mailto:work@alexandercheprasov.aleeas.com?subject=%D0%A1%D0%BE%D1%82%D1%80%D1%83%D0%B4%D0%BD%D0%B8%D1%87%D0%B5%D1%81%D1%82%D0%B2%D0%BE%20%D0%BF%D0%BE%20LifeKPI">Обсудить сотрудничество <span>→</span></a>
              <ContactSocials />
            </div>
          </div>
        </section>

        <section className={styles.team} aria-labelledby="team-title">
          <p className={styles.sectionNumber}>02</p>
          <div>
            <h2 id="team-title">Создано вместе</h2>
            <div className={styles.teamList}>
              <a className={styles.person} href="https://t.me/nirayo" target="_blank" rel="noopener noreferrer" aria-label="Никита Райков в Telegram">
                <span className={styles.personAvatar} aria-hidden="true">НР</span>
                <div><h3>Никита Райков</h3><p>Разработчик</p></div>
              </a>
            </div>
          </div>
        </section>
      </article>

      <footer className={styles.footer}><span>© 2026 Александр Чепрасов. Все права защищены.</span><a href="/">Alexander Cheprasov</a></footer>
    </main>
  );
}
