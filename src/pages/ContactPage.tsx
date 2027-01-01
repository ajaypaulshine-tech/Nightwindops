import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import Fade from "../components/Fade";
import { COMPANY, INTERESTS } from "../data/site";

const field =
  "mt-2 block h-[52px] w-full rounded-xl border border-[#86868b] bg-white px-4 text-[17px] font-normal focus:border-teal";

/** There is no backend yet, so the form opens the visitor's email app with the enquiry filled in. */
export default function ContactPage() {
  const wanted = new URLSearchParams(window.location.search).get("interest");
  const initial = INTERESTS.find((i) => i.key === wanted) ?? INTERESTS[0];
  const [opened, setOpened] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const subject = `${get("interest")} enquiry from ${get("company") || get("name")}`;
    const body = [
      `Name: ${get("name")}`,
      `Company: ${get("company") || "Not given"}`,
      `Email: ${get("email")}`,
      `Interested in: ${get("interest")}`,
      "",
      get("details"),
    ].join("\r\n");
    window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <>
    <section className="pt-16 pb-28 md:pt-24">
      <div className="mx-auto w-[min(640px,100%-44px)]">
        <div className="text-center">
          <h1 className="display">Let’s talk.</h1>
          <p className="lead mt-5 text-ink-2">Book a demo, or tell us what you need.</p>
        </div>
        <form onSubmit={handleSubmit} className="mt-12 grid gap-5 sm:grid-cols-2">
          <label className="text-[15px] font-medium">
            Name
            <input id="name" name="name" autoComplete="name" required className={field} />
          </label>
          <label className="text-[15px] font-medium">
            Work email
            <input id="email" name="email" type="email" autoComplete="email" required className={field} />
          </label>
          <label className="text-[15px] font-medium">
            Company (optional)
            <input id="company" name="company" autoComplete="organization" className={field} />
          </label>
          <label className="text-[15px] font-medium">
            Interested in
            <span className="relative block">
              <select id="interest" name="interest" defaultValue={initial.label} className={`${field} appearance-none pr-11`}>
                {INTERESTS.map((i) => (
                  <option key={i.key}>{i.label}</option>
                ))}
              </select>
              <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-ink-2" />
            </span>
          </label>
          <label className="text-[15px] font-medium sm:col-span-2">
            Message
            <textarea id="details" name="details" rows={4} required className={`${field} h-auto py-3`} />
          </label>
          <div data-rise className="text-center sm:col-span-2">
            <button type="submit" className="pill mt-2">
              Write the email
            </button>
            <p role="status" className="mt-3 text-sm text-ink-2">
              {opened
                ? `Press send in your email app to finish. Nothing opened? Write to ${COMPANY.email}.`
                : "Opens your email app with these details filled in."}
            </p>
          </div>
        </form>
        <p className="mt-12 flex flex-wrap justify-center gap-x-8 text-teal">
          <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`} className="py-2 hover:underline">{COMPANY.phone}</a>
          <a href={`mailto:${COMPANY.email}`} className="py-2 hover:underline">{COMPANY.email}</a>
        </p>
      </div>
    </section>
      <Fade to="fog" />
    </>
  );
}
