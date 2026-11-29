import ProjectsSlider from "./ProjectsSlider";
import Signature from "./Signature";

const socials = [
  ["github", "GitHub", "https://github.com/AlexanderCheprasov"],
  ["telegram", "Telegram", "https://t.me/alexandercheprasov"],
  ["vk", "VK", "https://vk.ru/alexandercheprasov"],
  ["chat", "MAX", "https://max.ru/join/IC8Q7kSI5InsvEi-QY20Qb1FZEsz1iD4vw5AnrPxeV8"],
] as const;

function SocialIcon({ name }: { name: (typeof socials)[number][0] }) {
  if (name === "github") return <svg viewBox="0 0 512 512" aria-hidden="true"><path d="M416.57 286c-16 88.86-110.44 90.56-112.94 90.59 12.79 10.22 15.43 32.57 15.43 32.57s.67 64.91.67 81.38c0 6.65 2.14 10.25 4.71 12.15a257.82 257.82 0 0 1-136.88 0c2.57-1.9 4.71-5.5 4.71-12.15 0-7.25.13-23.93.27-40.3-65.82 16.26-87-32.84-87-32.84-4.83-20.09-24.15-36.12-24.15-36.12C63.81 374.32 67.32 366 67.32 366c39.53-11.42 57.1 32.51 57.1 32.51 33 35.14 68.52 10.75 68.52 10.75s2.64-22.35 15.43-32.57c-2.5 0-96.9-1.73-112.94-90.59 0 0-16.26-58.42 23.06-102.11 0 0-12.52-30.31 2.64-66.55 0 0 29-2 69.17 26.36 0 0 43.77-8.57 65.7-8.57s65.7 8.57 65.7 8.57c40.19-28.33 69.17-26.36 69.17-26.36 15.16 36.24 2.64 66.55 2.64 66.55 39.32 43.61 23.06 102.01 23.06 102.01Z" /></svg>;
  if (name === "telegram") return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.85 3.24 18.67 20.1c-.24 1.19-.86 1.48-1.75.92l-4.84-3.57-2.34 2.25c-.26.26-.48.48-.98.48l.35-4.93 8.98-8.11c.39-.35-.08-.55-.6-.2L6.39 13.92 1.62 12.43c-1.04-.33-1.06-1.04.22-1.54L20.5 3.7c.86-.32 1.62.2 1.35 1.54Z"/></svg>;
  if (name === "vk") return <svg viewBox="0 0 24 24" aria-hidden="true"><path transform="translate(-1.5 -0.55)" d="M3 6.1c.16 8.1 4.22 12.95 11.35 12.95h.4v-4.64c2.61.26 4.58 2.17 5.38 4.64H24c-1.02-3.71-3.7-5.77-5.37-6.56 1.67-.97 4.03-3.33 4.59-6.39h-3.43c-.73 2.49-2.91 4.85-5.04 5.06V6.1h-3.44v8.86C9.15 14.42 6.42 11.79 6.3 6.1H3Z"/></svg>;
  return <svg viewBox="0 0 720 720" aria-hidden="true"><path d="M350.4 9.6C141.8 20.5 4.1 184.1 12.8 390.4c3.8 90.3 40.1 168 48.7 253.7 2.2 22.2-4.2 49.6 21.4 59.3 31.5 11.9 79.8-8.1 106.2-26.4 9-6.1 17.6-13.2 24.2-22 27.3 18.1 53.2 35.6 85.7 43.4 143.1 34.3 299.9-44.2 369.6-170.3C799.6 291.2 622.5-4.6 350.4 9.6ZM269.4 504c-11.3 8.8-22.2 20.8-34.7 27.7-18.1 9.7-23.7-.4-30.5-16.4-21.4-50.9-24-137.6-11.5-190.9 16.8-72.5 72.9-136.3 150-143.1 78-6.9 150.4 32.7 183.1 104.2 72.4 159.1-112.9 316.2-256.4 218.6Z" /></svg>;
}

export default function Home() {
  return (
    <main>
      <section className="hero" id="about">
        <header className="header page-pad"><a className="brand" href="/"><img src="/favicon.png" alt="" width={18} height={18}/><span>Александр Чепрасов</span></a><a className="pill resume" href="https://disk.yandex.ru/i/RRSJTdKSwsgKQA?download=1" download target="_blank" rel="noreferrer">Резюме <b>→</b></a></header>
        <div className="hero-stage page-pad">
          <div className="socials" aria-label="Социальные сети">{socials.map(([className, label, href]) => <a key={className} className={`social ${className}`} aria-label={label} href={href} target="_blank" rel="noopener noreferrer"><SocialIcon name={className}/></a>)}</div>
          <div className="portrait-frame">
            <img
              className="portrait"
              src="/assets/portrait-alexander-cheprasov-hero.webp"
              srcSet="/assets/portrait-alexander-cheprasov-hero-900.webp 900w, /assets/portrait-alexander-cheprasov-hero.webp 1417w"
              sizes="(max-width: 900px) 145vw, 820px"
              alt="Александр Чепрасов"
              width={1417}
              height={1110}
              loading="eager"
              fetchPriority="high"
              decoding="sync"
            />
          </div>
          <div className="hero-copy"><div className="availability"><i/> Открыт для новых проектов</div><h1>Идеи становятся<br/>сильнее, когда их<br/>создают вместе.</h1></div>
          <aside className="intro" id="contacts"><p>Продакт-менеджер и сооснователь IT-проектов в сфере продуктивности и нетворкинга. Помогаю командам выстраивать процессы и доводить идеи до результата.</p><a className="pill" href="mailto:work@alexandercheprasov.aleeas.com?subject=%D0%A1%D0%BE%D0%BE%D0%B1%D1%89%D0%B5%D0%BD%D0%B8%D0%B5%20%D1%81%20%D1%81%D0%B0%D0%B9%D1%82%D0%B0%20%D0%90%D0%BB%D0%B5%D0%BA%D1%81%D0%B0%D0%BD%D0%B4%D1%80%D0%B0%20%D0%A7%D0%B5%D0%BF%D1%80%D0%B0%D1%81%D0%BE%D0%B2%D0%B0">Написать мне</a></aside>
        </div>
      </section>
      <ProjectsSlider />
      <section className="questions-entry page-pad" aria-labelledby="questions-title">
        <h2 id="questions-title">Открытые вопросы</h2>
        <a className="pill" href="/questions/">Посмотреть вопросы <span aria-hidden="true">↗</span></a>
      </section>
      <footer className="footer page-pad"><small>© 2026 Александр Чепрасов. Все права защищены.</small><div><Signature /></div></footer>
    </main>
  );
}
