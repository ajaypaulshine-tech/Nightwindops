import Accounts from "../components/Accounts";
import CallToAction from "../components/CallToAction";
import Fade from "../components/Fade";
import Laptop from "../components/Laptop";
import Daybreak from "../components/Daybreak";
import Links from "../components/Links";
import { BOOKS_FEATURES } from "../data/site";

export default function Books() {
  return (
    <>
      <Daybreak
        className="bg-fog pt-16 pb-16 text-center md:pt-24 md:pb-24"
        light="teal"
        title="Accounts, without the chasing."
        text="Sales, purchases, banking and stock, all posting to the same ledger."
      >
        <div className="wrap">
          <p className="text-[21px] font-semibold text-teal">Accounting software</p>
          <h1 className="mt-2 text-[clamp(3rem,10vw,10rem)] leading-none tracking-[-0.05em]">STRATA-Books</h1>
          <p className="lead mt-4 mb-7 md:mt-5">Every sale, bill and balance. One set of books.</p>
          <Links primary={["Book a demo", "/contact/?interest=books"]} secondary={["See what’s inside", "#features"]} />
        </div>
        <div className="mx-auto mt-14 w-[min(1280px,100%-32px)] md:mt-20">
          <Laptop />
        </div>
      </Daybreak>

      <Accounts />

      <Fade to="night" />
      <section className="bg-black py-[clamp(36px,5vw,72px)] text-center text-fog">
        <div className="wrap">
          <div>
            <h2 className="display">Down to zero.</h2>
            <p className="lead mx-auto mt-6 max-w-[34rem] text-[#a1a1a6]">
              Tick off the bank statement until the difference disappears.
            </p>
          </div>
          <div data-rise="zoom" className="mx-auto mt-14 h-[260px] max-w-[1176px] overflow-hidden rounded-[20px] md:mt-20 md:h-[clamp(480px,42vw,660px)]">
            <img
              src="/strata/reconciliation.jpg"
              alt="STRATA-Books bank reconciliation with a difference of zero"
              loading="lazy"
              className="w-[680px] max-w-none md:w-full"
            />
          </div>
        </div>
      </section>

      <Fade from="night" />

      <section id="features" className="section-y">
        <div className="wrap">
          <div className="text-center">
            <h2 className="display">What’s inside.</h2>
          </div>
          <div className="mt-14 md:mt-20">
            <dl className="grid gap-x-16 md:grid-cols-2">
              {BOOKS_FEATURES.map(([name, text]) => (
                <div key={name} className="border-t border-line py-6">
                  <dt className="text-2xl font-semibold tracking-[-0.03em]">{name}</dt>
                  <dd className="mt-1 text-ink-2">{text}</dd>
                </div>
              ))}
            </dl>
            <p className="border-t border-line pt-6 text-ink-2">
              Optional add-ons: payroll, payment reminders, reorder alerts and multi-currency.
            </p>
          </div>
        </div>
      </section>

      <Fade to="fog" />
      <div className="bg-fog">
        <CallToAction
          title="See it with your numbers."
          text="Tell us what you sell and how you keep your books today. We’ll show you the same work in STRATA-Books."
          label="Book a demo"
          interest="books"
        />
      </div>
    </>
  );
}
