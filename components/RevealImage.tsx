"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";

const STAGGER = 100; // ms Versatz zwischen Bildern derselben Reihe

// Blendet das Bild ein, sobald es ins Fenster scrollt: aus unsichtbar,
// von 85 % auf 100 % Größe und mit leichter Bewegung von rechts. Beim
// Hochscrollen läuft die Animation rückwärts, sobald das Bild den unteren
// Fensterrand erreicht. Stehen mehrere Karten nebeneinander (breiter
// Bildschirm), erscheinen sie zeitversetzt von links nach rechts und
// verschwinden von rechts nach links; einspaltig (mobil) läuft jedes Bild für
// sich. Bei "Bewegung reduzieren" im System erscheint es sofort.
export function RevealImage({
  className = "",
  alt,
  style,
  ...props
}: ImageProps) {
  const ref = useRef<HTMLImageElement>(null);
  const [state, setState] = useState({ visible: false, delay: 0 });
  const { visible, delay } = state;

  useEffect(() => {
    const img = ref.current;
    if (!img) return;
    // Bei reduzierter Bewegung greifen die Ausgangswerte unten nicht (motion-safe)
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Gemessen wird die Karte, nicht das gerade skalierte/verschobene Bild.
    // Das Bild sitzt oben in der Karte, seine Höhe ändert sich nicht.
    const box = img.parentElement ?? img;
    let lastY = window.scrollY;
    let frame = 0;
    let shown = false;

    // Position in der eigenen Reihe: Karten derselben Liste mit gleicher
    // Oberkante stehen nebeneinander
    const rowPosition = () => {
      const top = box.getBoundingClientRect().top;
      const row = Array.from(box.parentElement?.children ?? [box]).filter(
        (el) => Math.abs(el.getBoundingClientRect().top - top) < 2,
      );
      return { index: Math.max(row.indexOf(box), 0), count: row.length };
    };
    const show = (next: boolean) => {
      if (next === shown) return;
      shown = next;
      const { index, count } = rowPosition();
      // rein: links zuerst, raus: rechts zuerst
      const step = next ? index : count - 1 - index;
      setState({ visible: next, delay: step * STAGGER });
    };

    const update = (initial = false) => {
      frame = 0;
      const y = window.scrollY;
      const down = y > lastY;
      lastY = y;
      const vh = window.innerHeight;
      const top = box.getBoundingClientRect().top;
      const bottom = top + img.offsetHeight;

      // Beim Runterscrollen (und beim Laden) einblenden, sobald das Bild
      // gut 10 % ins Fenster gekommen ist
      if ((initial || down) && top < vh * 0.9) show(true);
      // Beim Hochscrollen zurückspielen, sobald die Unterkante des Bildes
      // den unteren Fensterrand erreicht
      else if (!initial && !down && bottom > vh) show(false);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(() => update());
    };

    frame = requestAnimationFrame(() => update(true));
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <Image
      ref={ref}
      alt={alt}
      style={{ ...style, transitionDelay: `${delay}ms` }}
      className={`transition-[opacity,translate,scale] duration-500 ease-out motion-reduce:transition-none ${
        visible
          ? "translate-x-0 scale-100 opacity-100"
          : "motion-safe:translate-x-10 motion-safe:scale-[0.85] motion-safe:opacity-0"
      } ${className}`}
      {...props}
    />
  );
}
