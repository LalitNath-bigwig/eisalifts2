import Image from "next/image";

const facts = [
  { value: "IS + EN81", text: "Safety parts built in-house to IS specifications, and to EN81 on request" },
  { value: "80%", text: "Less wiring and connections with our single-wire serial technology" },
  { value: "PF ≈ 1", text: "VVVF drives that save energy and run with a power factor close to 1" },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-[radial-gradient(120%_80%_at_0%_0%,#fff_0%,#fff6f6_55%,#fde7e9_100%)] text-ink"
    >
      {/* Landing doors: part once on load, like a lift arriving. */}
      <div className="pointer-events-none fixed inset-0 z-[60] flex" aria-hidden>
        <div className="door-left relative h-full w-1/2 bg-rose">
          <div className="absolute inset-y-0 right-0 w-px bg-signal/25" />
        </div>
        <div className="door-right relative h-full w-1/2 bg-rose">
          <div className="absolute inset-y-0 left-0 w-px bg-signal/25" />
        </div>
      </div>

      <div className="mx-auto grid min-h-[100svh] max-w-[1320px] gap-12 px-5 pb-12 pt-28 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:pt-32">
        <div className="flex flex-col justify-center lg:col-span-6">
          <h1 className="display rise max-w-[13ch] text-[clamp(2.65rem,6vw,5.50rem)] text-ink" style={{ animationDelay: "1.05s" }}>
            The ideal solution for all vertical transport
          </h1>
          <p className="rise mt-7 max-w-[44ch] text-lg leading-relaxed text-mute sm:text-xl" style={{ animationDelay: "1.25s" }}>
            Passenger, home, hospital and goods lifts, designed and built in Noida for Indian buildings, Indian
            weather and Indian power supply.
          </p>
          <div className="rise mt-10 flex flex-wrap gap-3" style={{ animationDelay: "1.4s" }}>
            <a href="#enquiry" className="rounded-full bg-signal px-7 py-3.5 font-medium text-white shadow-lg shadow-signal/20 transition-colors hover:bg-signal-dark">
              Get a quote
            </a>
            <a href="#lifts" className="rounded-full border border-ink/15 bg-white/60 px-7 py-3.5 font-medium text-ink transition-colors hover:border-signal hover:text-signal">
              See our lifts
            </a>
          </div>
        </div>

        <div className="rise relative min-h-[380px] lg:col-span-6" style={{ animationDelay: "1.15s" }}>
          <div className="absolute inset-0 overflow-hidden rounded-[32px] lg:-mr-8 xl:-mr-16">
            <Image
              src="/img/lobby.jpg"
              alt="A bright lift lobby with stone walls and a wooden ceiling"
              fill
              priority
              sizes="(min-width:1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <dl
          className="rise grid gap-4 sm:grid-cols-3 lg:col-span-12"
          style={{ animationDelay: "1.6s" }}
        >
          {facts.map((f) => (
            <div key={f.value} className="rounded-[22px] border border-steel-2 bg-white/80 p-6 shadow-[0_18px_40px_-28px_rgb(120_20_30/0.35)] backdrop-blur sm:p-7">
              <dt className="font-display text-[34px] leading-none text-signal sm:text-[40px]">{f.value}</dt>
              <dd className="mt-3 max-w-[34ch] text-[15px] leading-relaxed text-mute">{f.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
