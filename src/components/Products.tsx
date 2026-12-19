import Image from "next/image";
import { products } from "@/content";

export default function Products() {
  return (
    <section id="lifts" className="bg-steel py-24 text-ink sm:py-32">
      <div className="mx-auto grid max-w-[1320px] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <h2 className="display text-[clamp(2.25rem,4.2vw,3.6rem)] text-ink">
              A lift for every building
            </h2>
            <p className="mt-6 max-w-[38ch] text-lg leading-relaxed text-mute">
              From a two-storey house to a reactor building. Each lift is built to order, in the finish and
              capacity your building needs.
            </p>
            <a
              href="#enquiry"
              className="mt-10 inline-block rounded-full border border-signal/40 px-7 py-3.5 font-medium text-signal transition-colors hover:bg-signal hover:text-white"
            >
              Ask for a lift that fits
            </a>
          </div>
        </div>

        <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:col-span-8">
          {products.map((p, i) => (
            <li key={p.slug} id={`lift-${p.slug}`} className={`scroll-mt-28 ${i % 2 === 1 ? "sm:translate-y-24" : ""}`}>
              <a href="#enquiry" className="group block">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-steel-2">
                  <Image
                    src={p.image}
                    alt={p.alt}
                    fill
                    sizes="(min-width:1024px) 30vw, (min-width:640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
                  />
                </div>
                <h3 className="mt-5 font-display text-[26px] leading-tight text-ink transition-colors group-hover:text-signal">{p.name}</h3>
                <p className="mt-2 max-w-[42ch] text-[15px] leading-relaxed text-mute">{p.text}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="hidden h-24 sm:block" aria-hidden />
    </section>
  );
}
