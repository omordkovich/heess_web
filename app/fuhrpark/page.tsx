import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { BrandHero } from "@/components/BrandHero";
import { ScrollPanImage } from "@/components/ScrollPanImage";
import { pageMetadata } from "@/lib/seo";
import image04 from "@/public/fahrer_01.webp";
import bus20 from "@/public/fahrzeuge/bus_20.webp";
import bus22 from "@/public/fahrzeuge/bus_22.webp";
import bus76 from "@/public/fahrzeuge/bus_76.webp";
import bus90 from "@/public/fahrzeuge/bus_90.webp";
import bus92 from "@/public/fahrzeuge/bus_92.webp";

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
};

const fleet: {
  title: string;
  range: string;
  text: string;
  vehicles: Vehicle[];
}[] = [
  {
    title: "Kleinbusse",
    range: "20–22 Plätze",
    text: "Wendig und komfortabel – ideal für kleine Gruppen, Flughafentransfers und Vereinsfahrten.",
    vehicles: [
      {
        seats: 20,
        name: "Sprinter",
        image: bus20,
        alt: "Weißer Sprinter Kleinbus mit 20 Plätzen",
      },
      {
        seats: 22,
        name: "Sprinter",
        image: bus22,
        alt: "Schwarzer Sprinter Kleinbus mit 22 Plätzen",
      },
    ],
  },
  {
    title: "Doppelstockbusse",
    range: "76–92 Plätze",
    text: "Viel Platz auf zwei Ebenen – für Schulfahrten, Betriebsausflüge und mehrtägige Reisen mit großen Gruppen.",
    vehicles: [
      {
        seats: 76,
        name: "Doppelstock-Reisebus",
        image: bus76,
        alt: "Weiß-schwarzer Doppelstock-Reisebus mit 76 Plätzen",
      },
      {
        seats: 90,
        name: "Doppelstock-Reisebus",
        image: bus90,
        alt: "Weiß-schwarzer Doppelstock-Reisebus von Heeß mit 90 Plätzen",
      },
      {
        seats: 92,
        name: "Doppelstock-Reisebus",
        image: bus92,
        alt: "Weiß-schwarzer Doppelstock-Reisebus von Heeß mit 92 Plätzen",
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
            <section key={category.title} aria-labelledby={category.title}>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                <h3
                  id={category.title}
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
                    className="flex flex-col overflow-hidden rounded-[24px] bg-sand p-6"
                  >
                    <Image
                      src={vehicle.image}
                      alt={vehicle.alt}
                      sizes="(min-width: 1280px) 400px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                      className="h-auto w-full mix-blend-multiply"
                    />
                    <div className="mt-4 flex items-baseline gap-2">
                      <span className="font-serif text-4xl text-navy">
                        {vehicle.seats}
                      </span>
                      <span className="text-lg text-navy">Plätze</span>
                    </div>
                    <p className="mt-1 text-muted">{vehicle.name}</p>
                  </li>
                ))}
                {category.vehicles.length % 3 !== 0 && (
                  <li className="hidden flex-col justify-end rounded-[24px] bg-navy p-6 text-white lg:flex">
                    <p className="font-serif text-2xl">
                      Andere Größe gesucht?
                    </p>
                    <p className="mt-3 text-white/80">
                      Sprechen Sie uns an – wir finden das passende Fahrzeug
                      für Ihre Gruppe.
                    </p>
                    <Link
                      href="/kontakt"
                      className="mt-6 font-semibold text-sky hover:text-white"
                    >
                      Anfrage stellen →
                    </Link>
                  </li>
                )}
              </ul>
            </section>
          ))}
        </div>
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
