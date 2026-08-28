"use client";

import { useEffect, useState } from "react";
import styles from "./page.module.css";

const frames = Array.from({ length: 10 }, (_, index) => `/assets/million-scroll/frame-${String(index).padStart(2, "0")}.png`);

export default function SiteScrollPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setFrame((current) => (current >= frames.length - 1 ? 0 : current + 1));
    }, 1650);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const togglePlayback = () => {
    if (frame === frames.length - 1) setFrame(0);
    setIsPlaying((current) => !current);
  };

  return (
    <div className={styles.player} aria-label="Плавная прокрутка сайта МИЛЬЁН">
      <div className={styles.playerViewport}>
        <div className={styles.playerTrack} style={{ transform: `translateY(-${frame * 10}%)` }}>
          {frames.map((src, index) => <img key={src} src={src} alt={index === 0 ? "Главная страница сайта бизнес-клуба МИЛЬЁН" : ""} />)}
        </div>
      </div>
      <div className={styles.playerControls}>
        <button type="button" onClick={togglePlayback} aria-label={isPlaying ? "Пауза" : "Воспроизвести запись"}>{isPlaying ? "Ⅱ" : "▶"}</button>
        <div className={styles.progress} aria-hidden="true"><i style={{ width: `${((frame + 1) / frames.length) * 100}%` }} /></div>
        <span>{String(frame + 1).padStart(2, "0")} / {String(frames.length).padStart(2, "0")}</span>
        <button type="button" className={styles.restart} onClick={() => { setFrame(0); setIsPlaying(true); }} aria-label="Запустить запись сначала">↻</button>
      </div>
    </div>
  );
}
