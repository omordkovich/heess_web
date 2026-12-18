"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";

// Leichte Bewegung, sobald das Bild ins Fenster scrollt: von 98 % auf
// 100 % Größe und ein kleines Stück von rechts, ohne Einblenden. Beim
// Hochscrollen läuft die Animation rückwärts, sobald das Bild den unteren
// Fensterrand erreicht. Bilder einer Reihe bewegen sich gleichzeitig.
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
      const top = box.getBoundingClientRect().top;
      const bottom = top + img.offsetHeight;

      // Beim Runterscrollen (und beim Laden) abspielen, sobald das Bild
      // gut 10 % ins Fenster gekommen ist
      if ((initial || down) && top < vh * 0.9) setVisible(true);
      // Beim Hochscrollen zurückspielen, sobald die Unterkante des Bildes
      // den unteren Fensterrand erreicht
      else if (!initial && !down && bottom > vh) setVisible(false);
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
