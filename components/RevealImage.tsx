"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";

// Leichte Bewegung, sobald das Bild ins Fenster scrollt: von 98 % auf
// 100 % Größe und ein kleines Stück von rechts, ohne Einblenden. Sobald das
// Bild die Kopfleiste oben oder den unteren Fensterrand erreicht, läuft die
// Animation rückwärts. Bilder einer Reihe bewegen sich gleichzeitig.
// Bei "Bewegung reduzieren" im System bleibt das Bild ruhig.
export function RevealImage({ className = "", alt, ...props }: ImageProps) {
  const ref = useRef<HTMLImageElement>(null);
  const [visible, setVisible] = useState(false);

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

    const update = (initial = false) => {
      frame = 0;
      const y = window.scrollY;
      const down = y > lastY;
      lastY = y;
      const vh = window.innerHeight;
      // Oben gilt die Unterkante der festen Kopfleiste als Rand
      const edge = Math.max(
        document.querySelector("header")?.getBoundingClientRect().bottom ?? 0,
        0,
      );
      const top = box.getBoundingClientRect().top;
      const bottom = top + img.offsetHeight;

      if (initial) {
        setVisible(top < vh * 0.9 && bottom > edge + vh * 0.1);
      } else if (down) {
        // Runterscrollen: oben zurückspielen, sobald die Oberkante des Bildes
        // die Kopfleiste erreicht; unten abspielen, sobald das Bild gut 10 %
        // ins Fenster gekommen ist
        if (top < edge) setVisible(false);
        else if (top < vh * 0.9) setVisible(true);
      } else {
        // Hochscrollen: spiegelbildlich, unten zurück, oben wieder abspielen
        if (bottom > vh) setVisible(false);
        else if (bottom > edge + vh * 0.1) setVisible(true);
      }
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
      className={`transition-[translate,scale] duration-1000 ease-out motion-reduce:transition-none ${
        visible
          ? "translate-x-0 scale-100"
          : "motion-safe:translate-x-1.5 motion-safe:scale-[0.98]"
      } ${className}`}
      {...props}
    />
  );
}
