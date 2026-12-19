import Image from "next/image";
import { clients } from "@/content";

export default function Clients() {
  return (
    <section aria-labelledby="clients-heading" className="border-y border-steel-2 bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-[1320px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12">
        <h2 id="clients-heading" className="display text-[clamp(1.6rem,2.4vw,2.1rem)] text-ink lg:col-span-3">
          Trusted by
        </h2>
        <ul className="grid grid-cols-3 items-center gap-x-8 gap-y-10 sm:grid-cols-4 lg:col-span-9 lg:grid-cols-6">
          {clients.map((c) => (
            <li key={c.logo} className="flex justify-center">
              <Image
                src={c.logo}
                alt={c.name}
                width={160}
                height={64}
                style={{ width: "auto" }}
                className="h-9 w-auto max-w-full object-contain sm:h-12 sm:max-w-[140px]"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
