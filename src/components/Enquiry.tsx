"use client";

import { useState } from "react";
import { contact, products } from "@/content";

const field =
  "w-full rounded-xl border border-steel-2 bg-steel/70 px-4 py-3.5 text-ink placeholder:text-mute/60 transition-colors focus:border-signal focus:bg-white focus:outline-none";

export default function Enquiry() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const body = [
      `Name: ${get("name")}`,
      `Phone: ${get("phone")}`,
      `Email: ${get("email")}`,
      `City: ${get("city")}`,
      `Lift type: ${get("type")}`,
      "",
      get("message"),
    ].join("\n");
    const subject = `Lift enquiry from ${get("name")}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <section id="enquiry" className="bg-rose py-24 text-ink sm:py-32">
      <div className="mx-auto grid max-w-[1320px] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <h2 className="display text-[clamp(2.25rem,4.4vw,3.75rem)]">Tell us about your building</h2>
          <p className="mt-6 max-w-[40ch] text-lg leading-relaxed text-mute">
            Share a few details and a representative will call you back with options and a quote.
          </p>

          <dl className="mt-12 space-y-7">
            <div>
              <dt className="text-[13px] text-mute">Call</dt>
              <dd className="mt-1.5 flex flex-col gap-1 font-display text-2xl">
                {contact.phones.map((p) => (
                  <a key={p.href} href={p.href} className="w-fit hover:text-signal">{p.label}</a>
                ))}
              </dd>
            </div>
            <div>
              <dt className="text-[13px] text-mute">Email</dt>
              <dd className="mt-1.5 font-display text-2xl">
                <a href={`mailto:${contact.email}`} className="hover:text-signal">{contact.email}</a>
              </dd>
            </div>
            <div>
              <dt className="text-[13px] text-mute">Corporate office</dt>
              <dd className="mt-1.5 text-[16px] leading-relaxed text-ink/80">
                {contact.company}
                <br />
                {contact.address.join(", ")}
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7">
          <form onSubmit={onSubmit} className="rounded-[28px] border border-steel-2 bg-white p-6 shadow-[0_30px_80px_-40px_rgb(120_20_30/0.35)] sm:p-10">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="flex flex-col gap-2">
                <span className="text-[14px] text-ink/75">Your name</span>
                <input name="name" required autoComplete="name" className={field} />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-[14px] text-ink/75">Phone</span>
                <input name="phone" type="tel" required autoComplete="tel" inputMode="tel" className={field} />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-[14px] text-ink/75">Email</span>
                <input name="email" type="email" autoComplete="email" className={field} />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-[14px] text-ink/75">City</span>
                <input name="city" autoComplete="address-level2" className={field} />
              </label>
              <label className="flex flex-col gap-2 sm:col-span-2">
                <span className="text-[14px] text-ink/75">Type of lift</span>
                <select name="type" defaultValue="" className={`${field} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 10 6%22><path d=%22M1 1l4 4 4-4%22 stroke=%22%237a5b60%22 fill=%22none%22/></svg>')] bg-[length:12px] bg-[right_1rem_center] bg-no-repeat`}>
                  <option value="" disabled className="text-ink">Choose one</option>
                  {products.map((p) => (
                    <option key={p.slug} className="text-ink">{p.name}</option>
                  ))}
                  <option className="text-ink">Live camera survey</option>
                  <option className="text-ink">Modernisation of an existing lift</option>
                  <option className="text-ink">Maintenance or AMC</option>
                </select>
              </label>
              <label className="flex flex-col gap-2 sm:col-span-2">
                <span className="text-[14px] text-ink/75">About your building</span>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Number of floors, passengers or load, and when you need the lift"
                  className={`${field} resize-y`}
                />
              </label>
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[13px] text-mute">This opens your email app with your details filled in.</p>
              <button type="submit" className="rounded-full bg-signal px-8 py-3.5 font-medium text-white transition-colors hover:bg-signal-dark">
                Send enquiry
              </button>
            </div>
            {sent && (
              <p role="status" className="msg-in mt-6 rounded-xl border border-signal/30 bg-signal/5 px-4 py-3 text-[14px] text-signal-dark">
                Your email app should now be open with the enquiry ready to send. If it did not open, email us at{" "}
                {contact.email}.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
