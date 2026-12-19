import { faqs } from "@/content";

export default function Faq() {
  return (
    <section id="faq" className="bg-white py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="display text-[clamp(2.25rem,4.4vw,3.75rem)] text-ink">Common questions</h2>
          <p className="mt-6 max-w-[34ch] text-lg leading-relaxed text-mute">
            Something else on your mind? Write to{" "}
            <a href="mailto:sales@eisalifts.com" className="text-ink underline decoration-steel-2 underline-offset-4 hover:decoration-ink">
              sales@eisalifts.com
            </a>
            .
          </p>
        </div>

        <div className="lg:col-span-8">
          {faqs.map((f, i) => (
            <details key={f.q} className="group border-t border-steel-2 last:border-b" open={i === 0}>
              <summary className="flex cursor-pointer items-center justify-between gap-6 py-6 text-left">
                <span className="font-display text-[22px] leading-snug text-ink sm:text-[24px]">{f.q}</span>
                <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full border border-steel-2 transition-colors group-hover:border-ink" aria-hidden>
                  <span className="absolute h-px w-3 bg-ink" />
                  <span className="absolute h-3 w-px bg-ink transition-transform duration-300 group-open:rotate-90 group-open:scale-0" />
                </span>
              </summary>
              <p className="measure pb-7 pr-12 text-[16px] leading-relaxed text-mute">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
