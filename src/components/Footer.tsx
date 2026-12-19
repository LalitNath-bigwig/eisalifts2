import Image from "next/image";
import { contact, products, services } from "@/content";

export default function Footer() {
  return (
    <footer className="border-t border-steel-2 bg-white text-ink">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Image src="/logo-red.png" alt="EISA" width={900} height={182} className="h-7 w-auto" />
          <p className="mt-6 max-w-[36ch] text-[15px] leading-relaxed text-mute">
            Lifts designed, manufactured, installed and serviced by EISA Lifts Pvt. Ltd., Noida.
          </p>
        </div>

        <nav aria-label="Lifts" className="lg:col-span-3">
          <h2 className="text-[13px] text-mute">Lifts</h2>
          <ul className="mt-4 space-y-2.5">
            {products.map((p) => (
              <li key={p.slug}>
                <a href={`#lift-${p.slug}`} className="text-[15px] text-ink/75 hover:text-signal">{p.name}</a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services" className="lg:col-span-2">
          <h2 className="text-[13px] text-mute">Services</h2>
          <ul className="mt-4 space-y-2.5">
            {services.map((s) => (
              <li key={s.title}>
                <a href="#services" className="text-[15px] text-ink/75 hover:text-signal">{s.title}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="text-[13px] text-mute">Corporate office</h2>
          <address className="mt-4 space-y-2.5 text-[15px] not-italic leading-relaxed text-ink/75">
            <p>{contact.address.join(", ")}</p>
            {contact.phones.map((p) => (
              <p key={p.href}><a href={p.href} className="hover:text-signal">{p.label}</a></p>
            ))}
            <p>Fax {contact.fax}</p>
            <p><a href={`mailto:${contact.email}`} className="hover:text-signal">{contact.email}</a></p>
          </address>
        </div>
      </div>
      <div className="border-t border-steel-2">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-2 px-5 py-6 text-[13px] text-mute sm:flex-row sm:justify-between sm:px-8">
          <p>© 2026 {contact.company} All rights reserved.</p>
          <p>Photography from Unsplash.</p>
        </div>
      </div>
    </footer>
  );
}
