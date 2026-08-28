"use client";

import { useEffect, useState, type CSSProperties } from "react";

const projects = [
  { tag: "IT-ПРОДУКТ", title: "ITmode", text: "Фокус для разработчиков.\nСообщество, лиги и прогресс\nв одном приложении.", href: "/itmode" },
  { tag: "НЕТВОРКИНГ", title: "Бизнес-клуб\nМИЛЬЁН", text: "Собрали сообщество\nстудентов и запустили\nсовместные проекты.", href: "/million38" },
  { tag: "ПРОДУКТИВНОСТЬ", title: "LifeKPI - система \nпродуктивности", text: "Помогаем людям держать\nфокус и измерять\nличный прогресс.", href: "/projects/lifekpi" },
  {
    tag: "ОБУЧЕНИЕ",
    title: "Онлайн-платформа\nдля изучения SQL",
    text: "Понятный путь\nк практике SQL-запросов\nдля студентов-программистов.",
    href: "/sql-platform",
  },
] as const;

function useProjectsLayout() {
  const [layout, setLayout] = useState({ visible: 3, stacked: false });

  useEffect(() => {
    const update = () => {
      if (window.matchMedia("(max-width: 900px)").matches) {
        setLayout({ visible: 1, stacked: true });
      } else if (window.matchMedia("(max-width: 1100px)").matches) {
        setLayout({ visible: 2, stacked: false });
      } else {
        setLayout({ visible: 3, stacked: false });
      }
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return layout;
}

export default function ProjectsSlider() {
  const { visible, stacked } = useProjectsLayout();
  // The duplicated first cards make the last transition visually identical to
  // the first position. Resetting the underlying offset is therefore invisible.
  const pageCount = projects.length;
  const [index, setIndex] = useState(0);
  const [isResetting, setIsResetting] = useState(false);
  const gap = stacked ? 14 : visible === 1 ? 10 : visible === 2 ? 10 : 17;
  const loopIndex = pageCount;
  const displayIndex = index === loopIndex ? 0 : index;
  const loopedProjects = stacked ? projects : [...projects, ...projects.slice(0, visible)];

  useEffect(() => {
    setIndex(0);
    setIsResetting(false);
  }, [pageCount]);

  const next = () => setIndex((i) => Math.min(i + 1, loopIndex));

  const resetLoop = () => {
    if (index !== loopIndex) return;
    setIsResetting(true);
    setIndex(0);
    requestAnimationFrame(() => requestAnimationFrame(() => setIsResetting(false)));
  };

  return (
    <section className="projects page-pad" id="projects">
      <div className="projects-title">
        <h2>Проекты:</h2>
      </div>
      <div
        className={`projects-board${stacked ? " is-stacked" : ""}`}
        style={{ "--projects-visible": visible, "--projects-gap": `${gap}px` } as CSSProperties}
      >
        <div className="projects-viewport">
          <div
            className={`project-track${isResetting ? " is-resetting" : ""}`}
            onTransitionEnd={resetLoop}
            style={
              stacked
                ? { gap }
                : {
                    gap,
                    transform: `translateX(calc(-${index} * (100cqw + ${gap}px) / ${visible}))`,
                  }
            }
          >
            {loopedProjects.map((project, projectIndex) => {
              const content = (
                <>
                  <span>{project.tag}</span>
                  <h3>
                    {project.title.split("\n").map((line, i) => (
                      <span key={i}>
                        {line}
                        <br />
                      </span>
                    ))}
                  </h3>
                  <p>
                    {project.text.split("\n").map((line, i) => (
                      <span key={i}>
                        {line}
                        <br />
                      </span>
                    ))}
                  </p>
                  <b className="project-card-arrow" aria-hidden="true">
                    <svg viewBox="0 0 16 16" width="16" height="16">
                      <path d="M12.5 12.5 3.5 3.5M3.5 3.5h6.2M3.5 3.5v6.2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </b>
                </>
              );

              if ("href" in project && project.href) {
                return (
                  <a
                    key={`${project.title}-${projectIndex}`}
                    className="project-card"
                    href={project.href}
                  >
                    {content}
                  </a>
                );
              }

              return (
                <article className="project-card" key={`${project.title}-${projectIndex}`}>
                  {content}
                </article>
              );
            })}
          </div>
        </div>
        {!stacked && (
          <>
            <button type="button" className="projects-next" aria-label="Следующий проект" onClick={next}>
              →
            </button>
            <div className="projects-dots" role="tablist" aria-label="Слайды проектов">
              {Array.from({ length: pageCount }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={i === displayIndex}
                  aria-label={`Слайд ${i + 1}`}
                  className={i === displayIndex ? "is-active" : undefined}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
