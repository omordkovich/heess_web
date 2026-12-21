import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import bus from "@/public/fahrzeuge/bus_58.webp";

export const metadata: Metadata = {
  title: "Seite nicht gefunden",
  description: "Diese Seite gibt es nicht oder nicht mehr.",
};

export default function NotFound() {
  return (
    <main className="flex-1">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16">
        <div className="grid items-center overflow-hidden rounded-[32px] bg-sand md:grid-cols-2">
          {/* Die 404 steht hinter dem Bus, der von rechts vorfährt */}
          <div className="relative px-4 pt-6 md:order-last md:py-10 md:pl-0 md:pr-8">
            <p
              aria-hidden="true"
              className="text-center font-serif text-[clamp(9rem,44vw,17rem)] leading-none tracking-tight text-sky/35 lining-nums md:text-[clamp(10rem,23vw,19rem)]"
            >
              404
            </p>
            <Image
              src={bus}
              alt="Weißer Reisebus von Heeß"
              loading="eager"
              sizes="(min-width: 1280px) 600px, (min-width: 768px) 48vw, 92vw"
              className="relative -mt-[34%] h-auto w-full motion-safe:animate-[bus-arrive_1.2s_cubic-bezier(0.16,1,0.3,1)_both]"
            />
          </div>

          <div className="px-6 pb-12 pt-2 sm:px-12 md:py-14">
            <p className="text-sm uppercase tracking-[0.25em] text-muted">
              Fehler 404
            </p>
            <h1 className="mt-3 font-serif text-4xl text-navy lg:text-5xl">
              Diese Seite gibt es nicht.
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
              Die Seite wurde verschoben oder die Adresse ist nicht richtig
              geschrieben. Gerne helfen wir Ihnen auch telefonisch weiter.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                href="/"
                className="inline-block rounded-full bg-accent px-8 py-3 font-semibold text-white transition hover:brightness-110"
              >
                Zur Startseite
              </Link>
              <a
                href={`tel:${site.phoneTel}`}
                className="py-2 font-semibold text-navy underline-offset-4 hover:underline"
              >
                ☎ {site.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
