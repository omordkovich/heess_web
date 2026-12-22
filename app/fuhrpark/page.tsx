import type { Metadata } from "next";
import type { StaticImageData } from "next/image";
import Link from "next/link";
import { BrandHero } from "@/components/BrandHero";
import { RevealImage } from "@/components/RevealImage";
import { ScrollPanImage } from "@/components/ScrollPanImage";
import { VehicleGallery, type GalleryPhoto } from "@/components/VehicleGallery";
import { pageMetadata } from "@/lib/seo";
import image04 from "@/public/fahrer_01.webp";
import bus20 from "@/public/fahrzeuge/bus_20.webp";
import bus22 from "@/public/fahrzeuge/bus_22.webp";
import bus49 from "@/public/fahrzeuge/bus_49.webp";
import bus49photo1 from "@/public/fahrzeuge/bus_49_01.webp";
import bus49photo2 from "@/public/fahrzeuge/bus_49_02.webp";
import bus49photo3 from "@/public/fahrzeuge/bus_49_03.webp";
import bus49photo4 from "@/public/fahrzeuge/bus_49_04.webp";
import bus58 from "@/public/fahrzeuge/bus_58.webp";
import bus58photo1 from "@/public/fahrzeuge/bus_58_01.webp";
import bus58photo2 from "@/public/fahrzeuge/bus_58_02.webp";
import bus58photo3 from "@/public/fahrzeuge/bus_58_03.webp";
import bus58photo4 from "@/public/fahrzeuge/bus_58_04.webp";
import bus76 from "@/public/fahrzeuge/bus_76.webp";
import bus90 from "@/public/fahrzeuge/bus_90.webp";
import bus92 from "@/public/fahrzeuge/bus_92.webp";
import bus92photo1 from "@/public/fahrzeuge/bus_92_01.webp";
import bus92photo2 from "@/public/fahrzeuge/bus_92_02.webp";
import bus92photo3 from "@/public/fahrzeuge/bus_92_03.webp";
import placeholderImage from "@/public/fahrzeuge/platzhalter.webp";

export const metadata: Metadata = pageMetadata({
  title: "Reisebus & Sprinter mit Fahrer mieten",
  description:
    "Bus mit Fahrer mieten in Troisdorf: VIP-8-Sitzer, Sprinter mit 19 Plätzen und Doppelstockbusse bis 91 Plätze für Betriebsausflüge, Schul- und Vereinsfahrten.",
  path: "/fuhrpark",
});

const services = [
  "Transferfahrten",
  "Betriebsausflüge",
  "Schulfahrten",
  "Mehrtägige/mehrwöchige Auslandsfahrten",
  "Vereinsfahrten u.v.m",
];

type Vehicle = {
  seats: number;
  name: string;
  image: StaticImageData;
  alt: string;
  // Mit Fotos wird die Karte anklickbar und öffnet die Galerie
  photos?: GalleryPhoto[];
};

// Platzhalter, bis es echte Fotos gibt
const placeholder: GalleryPhoto = {
  image: placeholderImage,
  alt: "Platzhalterbild, Foto folgt",
};
const placeholders = Array<GalleryPhoto>(4).fill(placeholder);

const fleet: {
  id: string;
  title: string;
  range: string;
  text: string;
  vehicles: Vehicle[];
}[] = [
  {
    id: "kleinbusse",
    title: "Kleinbusse",
    range: "20–22 Plätze",
    text: "Wendig und komfortabel – ideal für kleine Gruppen, Flughafentransfers und Vereinsfahrten.",
    vehicles: [
      {
        seats: 20,
        name: "Sprinter",
        image: bus20,
        alt: "Weißer Sprinter Kleinbus mit 20 Plätzen",
        photos: placeholders,
      },
      {
        seats: 22,
        name: "Sprinter",
        image: bus22,
        alt: "Schwarzer Sprinter Kleinbus mit 22 Plätzen",
        photos: placeholders,
      },
    ],
  },
  {
    id: "einstoeckige-reisebusse",
    title: "Einstöckige Reisebusse",
    range: "49–58 Plätze",
    text: "Der klassische Reisebus auf einer Ebene – komfortabel für Tagesausflüge, Vereinsfahrten und Urlaubsreisen mittelgroßer Gruppen.",
    vehicles: [
      {
        seats: 49,
        name: "Einstöckiger Reisebus",
        image: bus49,
        alt: "Weißer einstöckiger Reisebus mit 49 Plätzen",
        photos: [
          {
            image: bus49photo1,
            alt: "Sitzreihen mit blauen Polstern, Blick nach vorn",
          },
          {
            image: bus49photo2,
            alt: "Blick durch den Gang nach hinten, Sitze mit Sicherheitsgurten",
          },
          {
            image: bus49photo3,
            alt: "Bord-WC am Einstieg",
          },
          {
            image: bus49photo4,
            alt: "Instrumente am Fahrerplatz",
          },
        ],
      },
      {
        seats: 58,
        name: "Einstöckiger Reisebus",
        image: bus58,
        alt: "Weißer einstöckiger Reisebus von Heeß mit 58 Plätzen",
        photos: [
          {
            image: bus58photo1,
            alt: "Sitzreihen mit dunklen Polstern, Blick durch den Gang",
          },
          {
            image: bus58photo2,
            alt: "Fahrerplatz mit Lenkrad und Armaturen",
          },
          {
            image: bus58photo3,
            alt: "Einstieg mit Stufen",
          },
          {
            image: bus58photo4,
            alt: "Bord-WC mit Waschbecken",
          },
        ],
      },
    ],
  },
  {
    id: "doppelstoeckige-reisebusse",
    title: "Doppelstöckige Reisebusse",
    range: "76–92 Plätze",
    text: "Viel Platz auf zwei Ebenen – für Schulfahrten, Betriebsausflüge und mehrtägige Reisen mit großen Gruppen.",
    vehicles: [
      {
        seats: 76,
        name: "Doppelstöckiger Reisebus",
        image: bus76,
        alt: "Weiß-schwarzer doppelstöckiger Reisebus mit 76 Plätzen",
        photos: placeholders,
      },
      {
        seats: 90,
        name: "Doppelstöckiger Reisebus",
        image: bus90,
        alt: "Weiß-schwarzer doppelstöckiger Reisebus von Heeß mit 90 Plätzen",
        photos: placeholders,
      },
      {
        seats: 92,
        name: "Doppelstöckiger Reisebus",
        image: bus92,
        alt: "Weiß-schwarzer doppelstöckiger Reisebus von Heeß mit 92 Plätzen",
        photos: [
          {
            image: bus92photo1,
            alt: "Sitzreihen mit hellen Kopfteilen, Blick durch den Gang",
          },
          {
            image: bus92photo2,
            alt: "Mittelgang mit Sitzreihen auf beiden Seiten",
          },
          {
            image: bus92photo3,
            alt: "Sitzgruppen mit Tischen",
          },
          placeholder,
        ],
      },
    ],
  },
];

export default function FuhrparkPage() {
  return (
    <main>
      <BrandHero kicker="Unser Leistungsangebot" title="Fuhrpark & Services" />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid overflow-hidden rounded-[32px] bg-navy text-white md:min-h-[26rem] md:grid-cols-[2fr_3fr]">
          <div className="relative min-h-72 overflow-hidden md:min-h-full">
            <ScrollPanImage
              src={image04}
              alt="Blick auf Lenkrad und Armaturen im Cockpit eines Reisebusses"
              fill
              sizes="(min-width: 1280px) 512px, (min-width: 768px) 40vw, 100vw"
              className="object-cover"
              pan="left"
            />
          </div>
          <div className="flex flex-col justify-center px-6 py-12 sm:px-12">
            <h2 className="font-serif text-3xl sm:text-4xl">
              Unsere Leistungen
            </h2>
            <ul className="mt-8 grid gap-3">
              {services.map((item) => (
                <li key={item} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="mt-[0.6em] size-2.5 shrink-0 rounded-full bg-sky"
                  />
                  <p className="text-lg leading-snug text-white/90">{item}</p>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-lg leading-relaxed text-white/80">
              Fragen Sie jetzt nach Ihrem ganz persönlichen Angebot an und wir
              liefern Ihnen eine auf Ihre Bedürfnisse zugeschnittene Lösung
              für Ihr Vorhaben.
            </p>
          </div>
        </div>
        <h2 className="mt-14 font-serif text-3xl text-navy">
          Unser Fuhrpark reicht von:
        </h2>
        <div className="mt-6 grid gap-12">
          {fleet.map((category) => (
            <section key={category.title} aria-labelledby={category.id}>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                <h3
                  id={category.id}
                  className="font-serif text-2xl text-navy sm:text-3xl"
                >
                  {category.title}
                </h3>
                <span className="rounded-full bg-navy px-3 py-1 text-sm font-semibold text-white">
                  {category.range}
                </span>
              </div>
              <p className="mt-3 max-w-2xl text-muted">{category.text}</p>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {category.vehicles.map((vehicle) => (
                  <li
                    key={vehicle.seats}
                    className="group relative flex flex-col overflow-hidden rounded-[24px] bg-sand"
                  >
                    <RevealImage
                      src={vehicle.image}
                      alt={vehicle.alt}
                      sizes="(min-width: 1280px) 400px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                      className="h-auto w-full"
                    />
                    <div className="flex items-baseline gap-2 px-6 pt-5">
                      <span className="font-serif text-4xl text-navy">
                        {vehicle.seats}
                      </span>
                      <span className="text-lg text-navy">Plätze</span>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center justify-between gap-3 px-6 pb-6">
                      <p className="text-muted">{vehicle.name}</p>
                      {vehicle.photos && (
                        <VehicleGallery
                          title={`${vehicle.name}, ${vehicle.seats} Plätze`}
                          photos={vehicle.photos}
                        />
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted">
          Die Bilder der Fahrzeuge sind beispielhaft.
        </p>
        <p className="mt-8 text-lg text-navy">
          Sprechen Sie mit unseren Mitarbeitern. Wir finden ganz sicher für
          jeden Anlass das richtige Fahrzeug.
        </p>
        <Link
          href="/kontakt"
          className="mt-8 inline-block max-w-full rounded-full bg-accent px-8 py-3 font-semibold text-white hover:brightness-110"
        >
          Persönliches Angebot anfragen
        </Link>
      </section>
    </main>
  );
}
