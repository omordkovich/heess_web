"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef } from "react";

const MIN_SCALE = 0.98; // Größe am Rand des sichtbaren Bereichs
const SHIFT_X = 6; // px nach rechts am Rand des sichtbaren Bereichs

// Größe und Lage hängen direkt von der Position im Fenster ab: steht die
// Bildmitte genau in der Mitte des sichtbaren Bereichs (zwischen Kopfleiste
// und unterem Fensterrand), ist das Bild bei 100 % und an seinem Platz. Je
// weiter es zum oberen oder unteren Rand wandert, desto kleiner wird es (bis
// 98 %) und desto weiter rückt es nach rechts (bis 6 px). Bei "Bewegung
// reduzieren" im System bleibt das Bild ruhig.
export function RevealImage({ alt, ...props }: ImageProps) {
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = ref.current;
    if (!img) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Gemessen wird die Karte, nicht das skalierte/verschobene Bild. Das Bild
    // sitzt oben in der Karte, seine Höhe ändert sich nicht.
    const box = img.parentElement ?? img;
    const header = document.querySelector("header");
    let frame = 0;

    const update = () => {
      frame = 0;
      const edge = Math.max(header?.getBoundingClientRect().bottom ?? 0, 0);
      const vh = window.innerHeight;
      const h = img.offsetHeight;
      const center = box.getBoundingClientRect().top + h / 2;
      const mid = (edge + vh) / 2;
      // 0 in der Mitte, 1 sobald das Bild ganz aus dem sichtbaren Bereich ist
      const reach = (vh - edge) / 2 + h / 2;
      const t = Math.min(Math.abs(center - mid) / reach, 1);

      img.style.scale = String(1 - (1 - MIN_SCALE) * t);
      img.style.translate = `${SHIFT_X * t}px 0`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return <Image ref={ref} alt={alt} {...props} />;
}
