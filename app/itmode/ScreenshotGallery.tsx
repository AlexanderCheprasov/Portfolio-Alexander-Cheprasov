"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./page.module.css";

const screenshots = [
  "Таймер фокусировки ITmode",
  "Выбор музыки и звуков для работы",
  "Блокировка отвлекающих приложений",
  "Люди, которые сейчас работают в фокусе",
  "Статистика и прогресс",
  "Общение в сообществе",
  "Профили участников сообщества",
  "Рейтинг участников лиги",
  "Профиль основателя в приложении ITmode",
];

export default function ScreenshotGallery() {
  const track = useRef<HTMLDivElement>(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(true);

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const update = () => {
      setCanGoBack(element.scrollLeft > 1);
      setCanGoForward(element.scrollLeft + element.clientWidth < element.scrollWidth - 1);
    };
    update();
    element.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      element.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const move = (direction: number) => {
    const element = track.current;
    if (!element) return;
    const item = element.querySelector<HTMLElement>("li");
    const distance = item ? item.offsetWidth + 14 : element.clientWidth;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollBy({ left: distance * direction, behavior: reducedMotion ? "instant" : "smooth" });
  };

  return (
    <section className={styles.gallery} aria-label="Скриншоты приложения ITmode">
      <div className={styles.galleryTrack} ref={track} tabIndex={0} aria-label="Скриншоты ITmode: прокручивайте влево и вправо">
        <ul className={styles.galleryList}>
          {screenshots.map((alt, index) => (
            <li className={styles.galleryItem} key={alt}>
              <img src={`/assets/itmode/app-store-${String(index + 1).padStart(2, "0")}.webp`} alt={alt} width={600} height={1334} loading={index < 4 ? "eager" : "lazy"} />
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.galleryControls} aria-label="Управление галереей">
        <button type="button" onClick={() => move(-1)} disabled={!canGoBack} aria-label="Предыдущие скриншоты"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m12 4-6 6 6 6" /></svg></button>
        <button type="button" onClick={() => move(1)} disabled={!canGoForward} aria-label="Следующие скриншоты"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m8 4 6 6-6 6" /></svg></button>
      </div>
    </section>
  );
}
