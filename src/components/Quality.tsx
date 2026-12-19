import Image from "next/image";

const materials = [
  { part: "Mild steel", source: "Tata, SAIL and Vizag" },
  { part: "Stainless steel", source: "Jindal Stainless, direct" },
  { part: "Switchgear", source: "Siemens" },
  { part: "Safety components", source: "Made in our own plant" },
];

export default function Quality() {
  return (
    <section id="quality" className="bg-white py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1320px] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <h2 className="display text-[clamp(2.25rem,4.4vw,3.75rem)] text-ink">
            Safety starts with the steel
          </h2>
          <p className="measure mt-7 text-lg leading-relaxed text-mute">
            We check raw material and workmanship at every step of manufacturing and installation. Every
            safety-critical part is made under our own supervision, to IS specifications and, where asked,
            international EN81.
          </p>

          <table className="mt-12 w-full text-left">
            <caption className="sr-only">Where our materials come from</caption>
            <tbody>
              {materials.map((m) => (
                <tr key={m.part} className="border-t border-steel-2 last:border-b">
                  <th scope="row" className="py-5 pr-6 align-top text-[15px] font-normal text-mute">{m.part}</th>
                  <td className="py-5 font-display text-[22px] text-ink">{m.source}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-12 rounded-[24px] bg-steel p-7 sm:p-8">
            <p className="text-[15px] text-mute">Trusted on government and nuclear projects by</p>
            <p className="mt-3 font-display text-[24px] leading-snug text-ink">
              RITES Limited and the Nuclear Power Corporation of India
            </p>
          </div>
        </div>

        <div className="relative lg:col-span-6">
          <div className="relative h-full min-h-[420px] overflow-hidden rounded-[28px]">
            <Image src="/img/welding.jpg" alt="A welder fabricating a steel part in a workshop" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
