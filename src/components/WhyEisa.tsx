import { advantages } from "@/content";

export default function WhyEisa() {
  return (
    <section id="why-eisa" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <h2 className="display text-[clamp(2.25rem,4.4vw,3.75rem)] text-ink lg:col-span-6">
            Why building owners choose EISA
          </h2>
          <p className="measure text-lg leading-relaxed text-mute lg:col-span-5 lg:col-start-8 lg:self-end">
            We would rather make a good lift than rely on good service to keep a poor one running. Here is what
            that means in practice.
          </p>
        </div>

        <dl className="mt-16 grid gap-px overflow-hidden rounded-[28px] bg-steel-2 sm:grid-cols-2 lg:grid-cols-3">
          {advantages.map((a) => (
            <div key={a.title} className="bg-steel p-8 sm:p-10">
              <dt className="font-display text-[26px] leading-tight text-ink">{a.title}</dt>
              <dd className="mt-4 text-[15px] leading-relaxed text-mute">{a.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
