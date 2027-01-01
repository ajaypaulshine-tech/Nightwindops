import CallToAction from "../components/CallToAction";
import Daybreak from "../components/Daybreak";
import Fade from "../components/Fade";
import Links from "../components/Links";
import Steps from "../components/Steps";
import { COMPANY, ENGAGEMENT, SECURITY } from "../data/site";

/** What a client actually receives: one finding, as it would appear in a report. */
function ExampleFinding() {
  return (
    <figure className="mx-auto max-w-[980px] text-left">
      <div className="rounded-t-[28px] bg-white px-6 pt-8 pb-10 text-ink md:px-12 md:pt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-full bg-[#c9271d] px-4 py-1 text-[15px] font-semibold text-white">High risk</span>
          <span className="text-[15px] text-ink-2">Finding 3 of 11</span>
        </div>
        <p className="mt-5 text-[clamp(1.5rem,3.4vw,2.4rem)] leading-tight font-semibold tracking-[-0.03em]">
          Any customer can open another customer’s invoice
        </p>
        <dl className="mt-7 grid gap-x-10 gap-y-5 md:grid-cols-3">
          {[
            ["Evidence", "Changing the number in the invoice address returned a document from a different account."],
            ["Impact", "Names, addresses and amounts for every customer could be collected."],
            ["Fix", "Check that the signed-in user owns the invoice before returning it."],
          ].map(([k, v]) => (
            <div key={k} className="border-t border-line pt-4">
              <dt className="font-semibold">{k}</dt>
              <dd className="mt-1 text-ink-2">{v}</dd>
            </div>
          ))}
        </dl>
        <figcaption className="mt-7 text-sm text-ink-2">Example finding, for illustration.</figcaption>
      </div>
    </figure>
  );
}

export default function CyberSecurity() {
  return (
    <>
      <Daybreak
        className="bg-[#061a2b] pt-20 text-center text-fog md:pt-28"
        light="blue"
        title="Before, during and after."
        text="We look for the way in before someone else does, keep watch while you work, and step in when something goes wrong."
      >
        <div className="wrap">
          <p className="text-[21px] font-semibold text-teal-light">Cyber Security</p>
          <h1 className="mt-3 text-[clamp(3rem,8.4vw,9rem)] leading-[1.02] tracking-[-0.045em]">We break in. So others can’t.</h1>
          <p className="lead mx-auto mt-6 mb-8 max-w-[38rem] text-[#a9b7c2]">
            Testing by engineers who also build software. You get answers your developers can use.
          </p>
          <Links dark primary={["Ask for an assessment", "/contact/?interest=security"]} secondary={["See the services", "#services"]} />
          <div className="mt-16 md:mt-24">
            <ExampleFinding />
          </div>
        </div>
      </Daybreak>

      <section id="services" className="pb-[clamp(88px,12vw,168px)]">
        <div className="wrap">
          <div>
            {SECURITY.map((g) => (
              <div key={g.name}>
                <div className="grid gap-x-12 gap-y-5 border-t border-line py-10 md:grid-cols-[4fr_7fr] md:py-14">
                  <h3 className="text-[clamp(2.4rem,5vw,4rem)] leading-none tracking-[-0.045em] text-teal">{g.name}</h3>
                  <div>
                    <p className="text-[clamp(1.35rem,2.4vw,1.75rem)] leading-snug font-semibold tracking-[-0.025em]">{g.text}</p>
                    <ul className="mt-5 grid gap-x-8 gap-y-2 text-ink-2 sm:grid-cols-2 md:text-[19px]">
                      {g.items.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Fade to="fog" />
      <div className="bg-fog">
      <Steps title="No surprises." steps={ENGAGEMENT} />
      <CallToAction
        title="Where would they get in?"
        text="Tell us what you run and what worries you. We’ll suggest where to start."
        label="Ask for an assessment"
        interest="security"
      />
      <p className="-mt-16 pb-20 text-center text-ink-2 md:-mt-24">
        Work in security, or learning?{" "}
        <a href={COMPANY.discord} target="_blank" rel="noreferrer" className="text-teal hover:underline">Join our Discord</a>
      </p>
      </div>
    </>
  );
}
