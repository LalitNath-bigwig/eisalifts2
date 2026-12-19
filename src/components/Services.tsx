import { services } from "@/content";

export default function Services() {
  return (
    <section id="services" className="bg-steel py-24 sm:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="display max-w-[16ch] text-[clamp(2.25rem,4.4vw,3.75rem)] text-ink">
            Installation, upgrades and upkeep
          </h2>
          <p className="max-w-[44ch] text-lg leading-relaxed text-mute">
            Whether you are building, upgrading an old lift or need one fixed today, the same trained team
            handles it.
          </p>
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <li key={s.title} className="flex flex-col rounded-[22px] bg-white p-7">
              <h3 className="font-display text-[24px] leading-tight text-ink">{s.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-mute">{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
