"use client";

import { useEffect, useRef } from "react";

export default function Signature() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let done = false;
    let raf = 0;

    const play = () => {
      if (done) return;
      done = true;
      cancelAnimationFrame(raf);
      el.classList.add("is-writing");
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onScroll);
    };

    const inView = () => {
      const rect = el.getBoundingClientRect();
      return rect.top < window.innerHeight && rect.bottom > 0;
    };

    const onScroll = () => {
      if (inView()) play();
    };

    const loop = () => {
      if (inView()) {
        play();
        return;
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    window.addEventListener("resize", onScroll);
    raf = requestAnimationFrame(loop);

    return () => {
      done = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <span ref={ref} className="signature" aria-label="Alexander Cheprasov">
      Alexander Cheprasov
    </span>
  );
}
