import { ArrowUp } from "lucide-react";
import CallToAction from "../components/CallToAction";
import Daybreak from "../components/Daybreak";
import Fade from "../components/Fade";
import Links from "../components/Links";
import Steps from "../components/Steps";
import { AI_SOLUTIONS, APPS, PROJECT_STEPS } from "../data/site";

function PhoneAssistant() {
  return (
    <figure className="mx-auto w-[min(340px,88%)]">
      <div className="rounded-t-[54px] bg-[#0b0b0d] p-3 pb-0 ring-1 ring-black/30">
        <div className="rounded-t-[43px] bg-white px-4 pt-3 pb-5 text-left text-[16px] leading-snug">
          <div className="mx-auto h-6 w-24 rounded-full bg-[#0b0b0d]" />
          <p className="mt-5 text-center font-semibold">Ask the handbook</p>
          <div className="mt-6 flex flex-col gap-2.5">
            <p data-rise="pop" data-delay="500" className="origin-bottom-right ml-auto max-w-[85%] rounded-3xl rounded-br-md bg-teal px-4 py-2.5 text-white">
              Can I carry leave over to next year?
            </p>
            <p data-rise="pop" data-delay="1200" className="origin-bottom-left max-w-[90%] rounded-3xl rounded-bl-md bg-[#e9e9eb] px-4 py-2.5">
              Yes, up to 5 earned days. Use them before the end of March.
            </p>
            <p data-rise="pop" data-delay="1500" className="ml-3 text-[13px] text-ink-2">From: Leave policy, page 4</p>
            <p data-rise="pop" data-delay="2200" className="origin-bottom-right ml-auto max-w-[85%] rounded-3xl rounded-br-md bg-teal px-4 py-2.5 text-white">How many do I have left?</p>
            <p data-rise="pop" data-delay="2900" className="origin-bottom-left max-w-[90%] rounded-3xl rounded-bl-md bg-[#e9e9eb] px-4 py-2.5">You have 7 earned days.</p>
          </div>
          <div className="mt-6 flex items-center justify-between rounded-full border border-line py-1.5 pr-1.5 pl-4 text-ink-2">
            Ask a question
            <span className="grid size-8 place-items-center rounded-full bg-teal text-white"><ArrowUp aria-hidden="true" className="size-4" /></span>
          </div>
        </div>
      </div>
      <figcaption className="sr-only">Example of a company assistant on a phone</figcaption>
    </figure>
  );
}

export default function AiSolutions() {
  return (
    <>
      <Daybreak
        className="bg-[#dff3f2] pt-20 text-center md:pt-28"
        light="teal"
        title="Put AI to work."
        text="On real tasks, with your data under your control."
      >
        <div className="wrap">
          <p className="text-[21px] font-semibold text-teal-dark">AI &amp; Apps</p>
          <h1 className="mt-3 text-[clamp(3rem,8.4vw,9rem)] leading-[1.02] tracking-[-0.045em]">AI that knows your business.</h1>
          <p className="lead mx-auto mt-6 mb-8 max-w-[38rem] text-[#3f5557]">
            Assistants, automation and custom applications, built around the way you already work.
          </p>
          <Links primary={["Start a project", "/contact/?interest=ai"]} secondary={["See the apps", "#apps"]} />
          <p className="mt-12 mb-4 text-sm text-[#3f5557] md:mt-16">Example of a custom assistant, for illustration.</p>
          <PhoneAssistant />
        </div>
      </Daybreak>

      <section id="ai" className="pb-[clamp(88px,12vw,168px)]">
        <div className="wrap">
          <div className="grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {AI_SOLUTIONS.map(([name, text]) => (
              <div key={name}>
                <h3 className="text-[26px] leading-tight tracking-[-0.03em]">{name}</h3>
                <p className="mt-2 text-ink-2">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Fade to="night" />
      <section id="apps" className="bg-black py-[clamp(36px,5vw,72px)] text-fog">
        <div className="wrap">
          <div className="text-center">
            <h2 className="display">Web. Mobile. Made to measure.</h2>
            <p className="lead mx-auto mt-6 max-w-[34rem] text-[#a1a1a6]">When nothing off the shelf fits, we make the one that does.</p>
          </div>
          <div className="mt-16 grid gap-4 md:mt-24 md:grid-cols-2">
            {APPS.map(([name, text]) => (
              <div key={name}>
                <div data-rise className="h-full rounded-[28px] bg-[#1d1d1f] p-8 md:min-h-[240px] md:p-11">
                  <h3 className="text-[clamp(1.8rem,3vw,2.5rem)] leading-tight tracking-[-0.035em]">{name}</h3>
                  <p className="mt-3 max-w-[24rem] text-[#a1a1a6] md:text-[19px]">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Fade from="night" to="fog" />
      <div className="bg-fog">
      <Steps title="From idea to everyday use." steps={PROJECT_STEPS} />
      <CallToAction
        title="What should it do?"
        text="A rough description is enough. We’ll come back with questions and an approach."
        label="Start a project"
        interest="ai"
      />
      </div>
    </>
  );
}
