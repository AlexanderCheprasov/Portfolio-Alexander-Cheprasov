"use client";

import { useEffect } from "react";

const COUNTER_ID = 112026673;

type Ym = (counterId: number, method: string, ...args: unknown[]) => void;

declare global {
  interface Window {
    ym?: Ym;
  }
}

function getGoal(anchor: HTMLAnchorElement) {
  const href = anchor.getAttribute("href") ?? "";

  if (href.startsWith("mailto:")) return "contact_intent";
  if (href.includes("disk.yandex.ru")) return "resume_download";
  if (/(t\.me|vk\.ru|max\.ru|github\.com)/.test(href)) return "social_outbound";
  if (/(itmode\.app|million38\.ru|lifekpi\.ru)/.test(href)) return "project_outbound";
  if (/^\/(itmode|million38|projects\/lifekpi|sql-platform)(?:$|[?#])/.test(href)) return "project_open";

  return null;
}

export default function YandexMetrika() {
  useEffect(() => {
    if (!window.ym) {
      const queue: unknown[][] = [];
      const ym = ((...args: unknown[]) => queue.push(args)) as Ym;
      window.ym = ym;
      (window.ym as Ym & { a?: unknown[][]; l?: number }).a = queue;
      (window.ym as Ym & { a?: unknown[][]; l?: number }).l = Date.now();
    }

    if (!document.getElementById("yandex-metrika-tag")) {
      const script = document.createElement("script");
      script.id = "yandex-metrika-tag";
      script.async = true;
      script.src = `https://mc.yandex.ru/metrika/tag.js?id=${COUNTER_ID}`;
      document.head.append(script);
    }

    if (document.documentElement.dataset.yandexCounter !== String(COUNTER_ID)) {
      window.ym(COUNTER_ID, "init", {
        clickmap: true,
        trackLinks: true,
        accurateTrackBounce: true,
        webvisor: true,
      });
      document.documentElement.dataset.yandexCounter = String(COUNTER_ID);
    }

    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest<HTMLAnchorElement>("a");
      if (!anchor) return;

      const goal = getGoal(anchor);
      if (goal) window.ym?.(COUNTER_ID, "reachGoal", goal);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <noscript>
      <div>
        <img src={`https://mc.yandex.ru/watch/${COUNTER_ID}`} style={{ position: "absolute", left: "-9999px" }} alt="" />
      </div>
    </noscript>
  );
}
