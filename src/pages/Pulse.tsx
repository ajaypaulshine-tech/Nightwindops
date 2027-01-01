import CallToAction from "../components/CallToAction";
import Daybreak from "../components/Daybreak";
import Fade from "../components/Fade";
import Links from "../components/Links";
import PulseStage from "../components/PulseStage";
import { PULSE_FEATURES } from "../data/site";

export default function Pulse() {
  return (
    <>
      <Daybreak
        id="about"
        className="dawn pt-16 text-center md:pt-24"
        light="peach"
        title="What is STRATA-Pulse?"
        titleClass="text-[#a5482a]"
        text="Your people tap the biometric device at the door. STRATA-Pulse turns every tap into hours, late arrivals and overtime, and keeps track of leave. No more adding up timesheets."
      >
        <div className="wrap">
          <p className="text-[21px] font-semibold text-[#8a3a1f]">Time attendance software</p>
          <h1 className="mt-2 text-[clamp(3rem,10vw,10rem)] leading-none tracking-[-0.05em]">STRATA-Pulse</h1>
          <p className="lead mt-4 mb-7">Know who’s in. Without asking.</p>
          <Links primary={["Book a demo", "/contact/?interest=pulse"]} secondary={["What is STRATA-Pulse?", "#about"]} />
        </div>
        <PulseStage />
      </Daybreak>

      <Fade to="peach" />
      <section className="bg-[#ffd9bf] pt-[clamp(36px,5vw,72px)] pb-[clamp(130px,12vw,190px)] text-center">
        <div className="wrap">
          <div>
            <h2 className="display">Every tap, explained.</h2>
            <p className="lead mx-auto mt-5 max-w-[40rem] text-[#6b4634]">
              Open anyone’s day. See the punches on one side, and the hours, lateness and overtime on the other.
            </p>
          </div>
          <div data-rise="zoom" className="mx-auto mt-14 max-w-[1280px] overflow-hidden rounded-[20px] text-left shadow-[0_20px_60px_rgba(120,60,30,0.2)] md:mt-20">
            <img
              src="/attendance/day.jpg"
              width={2000}
              height={1080}
              alt="One employee’s day: four punches, 8 hours 42 minutes worked, 21 minutes late, 45 minutes of overtime"
              loading="lazy"
              className="h-auto w-[720px] max-w-none md:w-full"
            />
          </div>
        </div>
      </section>

      <Fade from="peach" />

      <section id="features" className="section-y">
        <div className="wrap">
          <div className="text-center">
            <h2 className="display">Set the rules once.</h2>
          </div>
          <div className="mt-16 grid gap-x-16 gap-y-12 sm:grid-cols-2 md:mt-24 lg:grid-cols-3">
            {PULSE_FEATURES.map(([name, text]) => (
              <div key={name}>
                <h3 className="text-[26px] leading-tight tracking-[-0.03em] md:text-[32px]">{name}</h3>
                <p className="mt-2 text-ink-2 md:text-[19px]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Fade to="fog" />
      <div className="bg-fog">
        <CallToAction
          title="Try it on your team."
          text="Tell us how many people, sites and punch devices you have, and we’ll set up a demo to match."
          label="Book a demo"
          interest="pulse"
        />
      </div>
    </>
  );
}
