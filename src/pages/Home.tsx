import CallToAction from "../components/CallToAction";
import Laptop from "../components/Laptop";
import Links from "../components/Links";
import PulseStage from "../components/PulseStage";
import ScrollText from "../components/ScrollText";
import { CLIENTS, SECTORS } from "../data/site";

export default function Home() {
  return (
    <>
      <section className="relative min-h-[calc(100svh-68px)] overflow-hidden bg-[#030d1e] text-center text-fog">
        <img
          src="/night-wind.jpg"
          alt=""
          width={2880}
          height={1728}
          className="settle absolute inset-0 size-full object-cover object-[78%_100%]"
        />
        <div className="wrap relative pt-[clamp(56px,9svh,120px)] pb-[46svh]">
          <h1 className="text-[clamp(3rem,8.4vw,9rem)] leading-[1.02] tracking-[-0.045em]">Intelligence, secured.</h1>
          <p className="lead mx-auto mt-5 mb-7 max-w-[56rem] text-[#c3d3e2]">
            AI solutions and cyber security for growing businesses.
          </p>
          <Links dark primary={["Talk to us", "/contact/"]} secondary={["See what we make", "#work"]} />
        </div>
      </section>

      <section id="vision" className="section-y">
        <div className="wrap">
          <h2 className="text-[21px] font-semibold text-teal">Our vision</h2>
          <ScrollText className="mt-4 text-[clamp(1.9rem,4.8vw,5.25rem)] leading-[1.12] font-semibold tracking-[-0.035em]">
            Every business should have intelligent software it can trust. So we build the two together. AI that does useful work, and the security to stand behind it.
          </ScrollText>
        </div>
      </section>

      <section id="work" className="pb-5">
        <h2 className="sr-only">What we make</h2>
        <div className="tiles grid-cols-1 md:grid-cols-2">
          <article className="overflow-hidden rounded-[28px] bg-fog pt-14 text-center md:col-span-2 md:pt-20">
            <div className="px-6">
              <p className="text-[19px] font-semibold text-teal">Accounting software</p>
              <h3 className="display">STRATA-Books</h3>
              <p className="lead mt-3 mb-6">Every sale, bill and balance. One set of books.</p>
              <Links primary={["Explore STRATA-Books", "/strata-books/"]} secondary={["Book a demo", "/contact/?interest=books"]} />
            </div>
            <div className="mx-auto mt-12 -mb-[9%] w-[min(1200px,94%)] md:mt-16">
              <Laptop />
            </div>
          </article>

          <article className="dawn overflow-hidden rounded-[28px] pt-14 text-center md:col-span-2 md:pt-20">
            <div className="px-6">
              <p className="text-[19px] font-semibold text-[#8a3a1f]">Time attendance software</p>
              <h3 className="display">STRATA-Pulse</h3>
              <p className="lead mt-3 mb-6">Know who’s in. Without asking.</p>
              <Links primary={["Explore STRATA-Pulse", "/strata-pulse/"]} secondary={["Book a demo", "/contact/?interest=pulse"]} />
            </div>
            <PulseStage />
          </article>

          <article className="flex flex-col overflow-hidden rounded-[28px] bg-[#061a2b] pt-14 text-center text-fog md:pt-16">
            <div className="px-6">
              <h3 className="text-[clamp(2.2rem,4vw,3.25rem)] leading-tight tracking-[-0.035em]">Cyber Security</h3>
              <p className="mt-2 mb-5 text-[19px] text-[#a9b7c2]">We break in. So others can’t.</p>
              <Links primary={["See the services", "/cyber-security/"]} />
            </div>
            <ul className="mt-12 text-[clamp(3rem,6.5vw,5.5rem)] leading-[1.04] font-semibold tracking-[-0.045em] md:mt-14">
              <li className="text-teal-light">Test.</li>
              <li className="text-[#36a9ae]">Monitor.</li>
              <li className="text-[#1f7f8a]">Respond.</li>
              <li className="pb-12 text-[#1c6676]">Comply.</li>
            </ul>
          </article>

          <article className="flex flex-col overflow-hidden rounded-[28px] bg-[#dff3f2] pt-14 text-center md:pt-16">
            <div className="px-6">
              <h3 className="text-[clamp(2.2rem,4vw,3.25rem)] leading-tight tracking-[-0.035em]">AI &amp; Apps</h3>
              <p className="mt-2 mb-5 text-[19px] text-[#3f5557]">Made for one business. Yours.</p>
              <Links primary={["See what’s possible", "/ai-solutions/"]} />
            </div>
            <div className="mx-auto mt-12 flex w-[min(440px,86%)] flex-1 flex-col justify-end gap-3 pb-12 text-left text-[17px] md:mt-14 md:text-[19px]">
              <p data-rise="pop" className="origin-bottom-right ml-auto max-w-[85%] rounded-3xl rounded-br-md bg-teal px-5 py-3 text-white">Which invoices are overdue?</p>
              <p data-rise="pop" data-delay="700" className="origin-bottom-left max-w-[88%] rounded-3xl rounded-bl-md bg-white px-5 py-3">
                Just one. INV-00002 for 248.000 KWD, due 10 December. Shall I draft a reminder?
              </p>
              <p data-rise="pop" data-delay="1500" className="origin-bottom-right ml-auto max-w-[85%] rounded-3xl rounded-br-md bg-teal px-5 py-3 text-white">Yes, please.</p>
              <p className="mt-1 text-center text-[13px] text-[#3f5557]">Example of a custom assistant</p>
            </div>
          </article>
        </div>
      </section>

      <section id="clients" className="section-y">
        <div className="wrap">
          <div className="text-center">
            <h2 className="display">{CLIENTS.length ? "Our clients." : "Who we build for."}</h2>
          </div>
          <div className="mt-14 md:mt-20">
            {CLIENTS.length ? (
              <ul className="flex flex-wrap items-center justify-center gap-x-16 gap-y-10">
                {CLIENTS.map((c) => (
                  <li key={c.name} className="text-2xl font-semibold text-ink-2">
                    {c.logo ? <img src={c.logo} alt={c.name} className="h-12 w-auto" /> : c.name}
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="grid gap-x-12 gap-y-9 md:grid-cols-3">
                {SECTORS.map(([name, text]) => (
                  <li key={name}>
                    <h3 className="text-[26px] leading-tight tracking-[-0.03em]">{name}</h3>
                    <p className="mt-2 text-ink-2">{text}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      <div className="bg-fog">
        <CallToAction title="Let’s build it." text="Tell us what you run today and what you wish it did." label="Talk to us" />
      </div>
    </>
  );
}
