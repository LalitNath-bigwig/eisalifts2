import Image from "next/image";

const sectors = [
  { title: "Residential and commercial", text: "Low-rise to high-rise, new installations and modernisation of existing lifts." },
  { title: "Goods and industrial", text: "Dumbwaiters, multi-ton freight lifts and service lifts for nuclear power plants." },
  { title: "Homes", text: "Glass, capsule and panel lifts for private houses, with or without a machine room." },
  { title: "Hospitals", text: "Bed lifts with frequency-converter control for smooth, shock-free travel." },
];

export default function About() {
  return (
    <section id="about" className="bg-white py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1320px] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="relative lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px]">
            <Image src="/img/hero-indicator.jpg" alt="A brass lift floor indicator dial on a wooden wall" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-6 right-4 hidden rounded-2xl bg-signal px-6 py-5 text-white shadow-xl shadow-signal/25 sm:block lg:-right-8">
            <p className="text-[13px] text-white/75">Corporate office</p>
            <p className="mt-1 font-display text-xl">Noida, Uttar Pradesh</p>
          </div>
        </div>

        <div className="flex flex-col justify-center lg:col-span-7 lg:pl-6">
          <h2 className="display text-[clamp(2.25rem,4.4vw,3.75rem)] text-ink">
            One team for every lift, from survey to service
          </h2>
          <p className="measure mt-7 text-lg leading-relaxed text-mute">
            EISA Lifts installs new lifts and modernises old ones at a fair price. Our engineers, plant and
            service teams handle the whole job, so you deal with one company from the first site visit to the
            last maintenance call.
          </p>

          <dl className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {sectors.map((s) => (
              <div key={s.title} className="border-t border-steel-2 pt-5">
                <dt className="font-display text-[22px] text-ink">{s.title}</dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-mute">{s.text}</dd>
              </div>
            ))}
          </dl>

          <a href="#enquiry" className="mt-12 self-start rounded-full bg-signal px-7 py-3.5 font-medium text-white transition-colors hover:bg-signal-dark">
            Talk to our team
          </a>
        </div>
      </div>
    </section>
  );
}
