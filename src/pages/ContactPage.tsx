import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { COMPANY, INTERESTS } from "../data/site";

const field =
  "mt-2 block h-[52px] w-full rounded-xl border border-[#86868b] bg-white px-4 text-[17px] font-normal focus:border-teal";

type Status = "idle" | "sending" | "sent" | "failed" | "opened";

const NOTES: Record<Status, string> = {
  idle: COMPANY.formKey ? "We will reply to you by email." : "Opens your email app with these details filled in.",
  sending: "Sending your message.",
  sent: "",
  failed: `Your message was not sent. Please try again, or write to ${COMPANY.email}.`,
  opened: `Press send in your email app to finish. Nothing opened? Write to ${COMPANY.email}.`,
};

/** Sends an enquiry to our inbox through Web3Forms. Throws unless the service confirms it. */
async function send(fields: Record<string, string>) {
  // Sent as ordinary form data, which browsers deliver without asking the service for permission first.
  const body = new FormData();
  for (const [name, value] of Object.entries({ access_key: COMPANY.formKey, ...fields })) body.append(name, value);
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { Accept: "application/json" },
    body,
    signal: AbortSignal.timeout(20000),
  });
  const result = await response.json();
  if (!response.ok || !result.success) throw new Error("Enquiry not accepted");
}

export default function ContactPage() {
  const wanted = new URLSearchParams(window.location.search).get("interest");
  const initial = INTERESTS.find((i) => i.key === wanted) ?? INTERESTS[0];
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const subject = `${get("interest")} enquiry from ${get("company") || get("name")}`;
    const fields = {
      Name: get("name"),
      Company: get("company") || "Not given",
      email: get("email"),
      "Interested in": get("interest"),
      Message: get("details"),
    };

    if (!COMPANY.formKey) {
      const { Message, email, ...rest } = fields;
      const lines = Object.entries({ ...rest, Email: email }).map(([label, value]) => `${label}: ${value}`);
      const body = [...lines, "", Message].join("\r\n");
      window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("opened");
      return;
    }

    setStatus("sending");
    try {
      // People never see the "botcheck" box, so a ticked one means an automated form filler: drop it quietly.
      if (!data.has("botcheck")) await send({ subject, ...fields });
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  if (status === "sent")
    return (
      <section className="section-y wrap text-center">
        <h1 ref={(el: HTMLElement | null) => el?.focus()} tabIndex={-1} className="display outline-none">Thank you.</h1>
        <p className="lead mt-5 mb-8 text-ink-2">We have your message and will reply by email.</p>
        <a href="/" className="pill">Back to the home page</a>
      </section>
    );

  return (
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
            <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            <button type="submit" disabled={status === "sending"} className="pill mt-2 disabled:cursor-default disabled:opacity-60">
              {!COMPANY.formKey ? "Write the email" : status === "sending" ? "Sending…" : "Send message"}
            </button>
            <p role="status" className={`mt-3 text-sm ${status === "failed" ? "font-medium text-[#b3261e]" : "text-ink-2"}`}>
              {NOTES[status]}
            </p>
          </div>
        </form>
        <p className="mt-12 flex flex-wrap justify-center gap-x-8 text-teal">
          <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`} className="py-2 hover:underline">{COMPANY.phone}</a>
          <a href={`mailto:${COMPANY.email}`} className="py-2 hover:underline">{COMPANY.email}</a>
        </p>
      </div>
    </section>
  );
}
