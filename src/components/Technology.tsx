import Image from "next/image";
import { technologies } from "@/content";
import StatusDisplay from "./StatusDisplay";

export default function Technology() {
  return (
    <section id="technology" className="relative isolate overflow-hidden bg-steel py-24 text-ink sm:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <h2 className="display max-w-[18ch] text-[clamp(2.25rem,4.6vw,4rem)]">
          We all have a duty to use less energy
        </h2>
        <p className="measure mt-6 text-lg leading-relaxed text-mute">
          Years of R&amp;D have given us lifts that use less power and break down less often, without asking you
          to give up a single feature.
        </p>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <ul className="flex flex-col lg:col-span-6">
            {technologies.map((t) => (
              <li key={t.title} className="border-t border-steel-2 py-8 first:border-t-0 first:pt-0">
                <h3 className="font-display text-[28px] leading-tight text-signal">{t.title}</h3>
                <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-mute">{t.text}</p>
              </li>
            ))}
          </ul>

          <figure className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[28px] bg-display">
              <div className="relative aspect-[5/4]">
                <Image src="/img/panel.jpg" alt="" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover opacity-45" />
                <div className="absolute inset-0 bg-gradient-to-t from-display via-display/40 to-transparent" />
              </div>
              <div className="absolute inset-x-6 bottom-6 sm:inset-x-10 sm:bottom-10">
                <StatusDisplay />
              </div>
            </div>
            <figcaption className="mt-5 max-w-[56ch] text-[15px] leading-relaxed text-mute">
              Every floor shows what the lift is doing: door opening, lift moving, door blocked or emergency stop
              pressed, with an arrival chime. These come as standard, at no extra cost.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
