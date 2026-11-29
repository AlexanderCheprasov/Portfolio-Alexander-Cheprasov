import type { Metadata } from "next";
import { getSiteOrigin } from "../site-url";
import styles from "./page.module.css";

const questions = [
  { topic: "САЙТЫ И ИИ", title: "Зачем создавать личный сайт, когда ИИ может сделать его за пару запросов?", text: "Если приличный сайт стал доступен почти каждому, какую ценность он несёт? Для работы достаточно резюме или у сайта есть другая роль?", url: "https://t.me/alexandercheprasov/50" },
  { topic: "ИИ И УСПЕХ", title: "Проблема в неспособности ИИ просчитать жизненный успех или секретов успеха нет?", text: "После эксперимента с сотнями текстов о саморазвитии я задумался о разнице между сгенерированными советами и прожитым опытом.", url: "https://t.me/alexandercheprasov/32" },
  { topic: "НАВЫКИ И АДАПТИВНОСТЬ", title: "А у навыков есть градация?", text: "Знакомство с современными технологиями не всегда помогает справиться со старым кнопочным телефоном. Что это говорит о наших навыках?", url: "https://t.me/alexandercheprasov/31" },
  { topic: "САМОПОЗНАНИЕ", title: "Кто ты такой? И как это понять по-настоящему?", text: "Можно ли увидеть себя через близких, созданные проекты, книги и то, что мы выбираем каждый день?", url: "https://t.me/alexandercheprasov/48" },
  { topic: "БИЗНЕС И ИИ", title: "В каких областях бизнеса реально используют ИИ?", text: "Размышление о разнице между потенциалом технологии и её применением в процессах и проектах.", url: "https://t.me/alexandercheprasov/28" },
] as const;

export async function generateMetadata(): Promise<Metadata> {
  const title = "Открытые вопросы | Александр Чепрасов";
  const description = "Вопросы Александра Чепрасова о людях, технологиях и поиске своего пути.";
  const canonical = `${await getSiteOrigin()}/questions/`;
  return { title, description, alternates: { canonical }, openGraph: { type: "website", title, description, url: canonical, siteName: "Александр Чепрасов", locale: "ru_RU", images: [] }, twitter: { card: "summary", title, description, images: [] } };
}

export default function QuestionsPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerStart}><a className={styles.back} href="/" aria-label="Вернуться на главную">←</a><a className={styles.brand} href="/">Александр Чепрасов</a></div>
        <a className={styles.resume} href="https://disk.yandex.ru/i/RRSJTdKSwsgKQA?download=1" download target="_blank" rel="noreferrer">Резюме <span>→</span></a>
      </header>
      <article className={styles.article}>
        <div className={styles.intro}><div className={styles.questionIcon} aria-hidden="true">?</div><h1>Открытые вопросы</h1><p>Здесь я собираю вопросы о людях, технологиях и поиске своего пути. Возможно, один из них станет началом нашего с вами интересного разговора.</p></div>
        <section className={styles.questionList} aria-label="Открытые вопросы">
          {questions.map((question, index) => <article className={styles.question} key={question.url}>
            <div className={styles.questionTop}><span>{question.topic}</span><span>{String(index + 1).padStart(2, "0")}</span></div>
            <h2>{question.title}</h2><p>{question.text}</p><a href={question.url} target="_blank" rel="noopener noreferrer">Читать в Telegram <span aria-hidden="true">↗</span></a>
          </article>)}
        </section>
        <div className={styles.closing}><div><h2>А как думаете вы?</h2><p>Можно прочитать публикации в канале и поделиться своим взглядом.</p></div><a className={styles.resume} href="https://t.me/s/alexandercheprasov" target="_blank" rel="noopener noreferrer">Открыть канал <span>↗</span></a></div>
      </article>
      <footer className={styles.footer}><span>© 2026 Александр Чепрасов. Все права защищены.</span><a href="/">Alexander Cheprasov</a></footer>
    </main>
  );
}
