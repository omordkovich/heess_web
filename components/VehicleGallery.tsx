"use client";

import Image, { type StaticImageData } from "next/image";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from "react";

export type GalleryPhoto = { image: StaticImageData; alt: string };

type VehicleGalleryProps = {
  title: string;
  photos: GalleryPhoto[];
};

const roundButton =
  "flex shrink-0 cursor-pointer items-center justify-center rounded-full transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

function Icon({ path }: { path: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-6 fill-none stroke-current stroke-2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={path} />
    </svg>
  );
}

// Macht die umgebende Karte anklickbar und öffnet die Fotos als Overlay im
// Look des aufgeklappten Menüs. Die Karte braucht "relative", weil sich die
// Klickfläche des Buttons über sie legt. Das native <dialog> übernimmt
// Escape, Fokus und das Sperren der Seite dahinter.
export function VehicleGallery({ title, photos }: VehicleGalleryProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  // Seite dahinter nicht scrollbar, ohne Sprung durch den Scrollbalken
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const scrollbar = window.innerWidth - root.clientWidth;
    root.style.overflow = "hidden";
    root.style.paddingRight = scrollbar ? `${scrollbar}px` : "";
    return () => {
      root.style.overflow = "";
      root.style.paddingRight = "";
    };
  }, [open]);

  const show = () => {
    setIndex(0);
    setOpen(true);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = (by: number) =>
    setIndex((i) => (i + by + photos.length) % photos.length);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  };
  const onBackdropClick = (event: MouseEvent) => {
    if (event.target === event.currentTarget) close();
  };

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`Fotos ansehen: ${title}`}
        onClick={show}
        className="cursor-pointer rounded-full bg-navy px-4 py-2 text-sm font-semibold text-white transition group-hover:bg-sky after:absolute after:inset-0 after:rounded-[24px] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-sky"
      >
        Fotos ansehen
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={() => setOpen(false)}
        onClick={onBackdropClick}
        onKeyDown={onKeyDown}
        className="m-0 h-dvh max-h-none w-full max-w-none place-items-center overflow-y-auto overscroll-contain bg-navy-deep/40 p-3 text-white opacity-0 backdrop-blur-sm transition-[opacity,display,overlay] transition-discrete duration-300 ease-in-out backdrop:bg-transparent open:grid open:opacity-100 motion-reduce:transition-none sm:p-6 starting:open:opacity-0"
      >
        {/* Breite so begrenzt, dass großes Bild und Bildleiste zusammen in
            die Fensterhöhe passen */}
        <div className="w-[min(100%,64rem,max(26rem,calc((100dvh-8.5rem)*1.05)))] rounded-[24px] border border-white/10 bg-navy/95 p-3 shadow-[0_24px_48px_rgba(7,25,44,0.35)] sm:p-4">
          <div className="flex items-center justify-between gap-4 pb-3 pl-2">
            <h4 id={titleId} className="font-serif text-lg sm:text-xl">
              {title}
            </h4>
            <div className="flex items-center gap-3">
              <p
                aria-live="polite"
                className="whitespace-nowrap text-sm text-white/80"
              >
                <span className="sr-only">Foto </span>
                {index + 1} / {photos.length}
              </p>
              <button
                type="button"
                aria-label="Galerie schließen"
                onClick={close}
                className={`${roundButton} size-11 hover:bg-white/10`}
              >
                <Icon path="M6 6l12 12M18 6L6 18" />
              </button>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-navy-deep">
            {/* Index als Schlüssel, weil Platzhalter mehrfach vorkommen */}
            {photos.map((photo, i) => (
              <Image
                key={i}
                src={photo.image}
                alt={photo.alt}
                aria-hidden={i !== index}
                fill
                sizes="(min-width: 1024px) 1024px, 100vw"
                className={`object-cover transition-opacity duration-300 ease-in-out motion-reduce:transition-none ${
                  i === index ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>

          <div className="mt-3 flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              aria-label="Vorheriges Foto"
              onClick={() => step(-1)}
              className={`${roundButton} size-9 bg-white/10 hover:bg-sky sm:size-11`}
            >
              <Icon path="M15 5l-7 7 7 7" />
            </button>
            <ul className="flex min-w-0 flex-1 gap-2 sm:gap-3">
              {photos.map((photo, i) => (
                <li key={i} className="min-w-0 flex-1">
                  <button
                    type="button"
                    aria-label={`Foto ${i + 1} groß anzeigen: ${photo.alt}`}
                    aria-current={i === index}
                    onClick={() => setIndex(i)}
                    className={`relative block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-lg transition focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:rounded-xl ${
                      i === index
                        ? "ring-3 ring-sky"
                        : "opacity-60 hover:opacity-100 focus-visible:opacity-100"
                    }`}
                  >
                    <Image
                      src={photo.image}
                      alt=""
                      fill
                      sizes="(min-width: 640px) 200px, 20vw"
                      className="object-cover"
                    />
                  </button>
                </li>
              ))}
            </ul>
            <button
              type="button"
              aria-label="Nächstes Foto"
              onClick={() => step(1)}
              className={`${roundButton} size-9 bg-white/10 hover:bg-sky sm:size-11`}
            >
              <Icon path="M9 5l7 7-7 7" />
            </button>
          </div>

          <p className="mt-3 text-center text-sm text-white/70">
            Die Bilder sind beispielhaft.
          </p>
        </div>
      </dialog>
    </>
  );
}
