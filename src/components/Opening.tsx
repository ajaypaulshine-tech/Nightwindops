import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import Links from "./Links";
import ScrollText from "./ScrollText";

const Wallpaper = () => (
  <img
    src="/night-wind.jpg"
    alt=""
    width={2880}
    height={1728}
    className="settle absolute inset-0 size-full object-cover object-[78%_100%]"
  />
);

const Headline = () => (
  <div className="wrap relative pt-[clamp(56px,9svh,120px)] text-center text-fog">
    <h1 className="text-[clamp(3rem,8.4vw,9rem)] leading-[1.02] tracking-[-0.045em]">Intelligence, secured.</h1>
    <p className="lead mx-auto mt-5 mb-7 max-w-[56rem] text-[#c3d3e2]">AI solutions and cyber security for growing businesses.</p>
    <Links dark primary={["Talk to us", "/contact/"]} secondary={["See what we make", "#work"]} />
  </div>
);

const VISION =
  "Every business should have intelligent software it can trust. So we build the two together. AI that does useful work, and the security to stand behind it.";
const visionText = "mt-4 text-[clamp(1.9rem,4.8vw,5.25rem)] leading-[1.12] font-semibold tracking-[-0.035em]";
const visionTitle = "text-[21px] font-semibold text-teal";

/**
 * The first two screens of the home page as one pinned scene. Scrolling lifts the headline away while daylight
 * rises through the night sky, and the vision comes up with it, so no edge between the two is ever on screen.
 */
function Scene() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.0005 });

  const headY = useTransform(p, [0, 0.3], ["0vh", "-16vh"]);
  const headOpacity = useTransform(p, [0.04, 0.26], [1, 0]);
  const headVisible = useTransform(p, (v) => (v > 0.27 ? "hidden" : "visible"));
  const skyScale = useTransform(p, [0, 0.55], [1, 1.22]);
  const lightY = useTransform(p, [0.03, 0.52], ["40%", "-60%"]);
  const visionOpacity = useTransform(p, [0.36, 0.5], [0, 1]);
  const visionY = useTransform(p, [0.34, 0.6], ["22vh", "0vh"]);
  const words = useTransform(p, [0.5, 0.9], [0, 1]);

  return (
    <section ref={ref} className="relative h-[290vh] bg-white">
      <div className="sticky top-[68px] h-[calc(100lvh-68px)] overflow-hidden">
        <motion.div style={{ scale: skyScale }} className="absolute inset-0 origin-[50%_85%] bg-[#030d1e]">
          <Wallpaper />
        </motion.div>
        <motion.div style={{ y: headY, opacity: headOpacity, visibility: headVisible }} className="relative">
          <Headline />
        </motion.div>
        {/* 2.5 screens tall: clear at the top, one full screen of white at the bottom */}
        <motion.div
          aria-hidden="true"
          style={{ y: lightY }}
          className="pointer-events-none absolute inset-x-0 top-0 h-[250%] bg-[linear-gradient(180deg,rgba(28,110,160,0)_0%,rgba(40,140,185,0.35)_14%,rgba(95,195,215,0.75)_28%,rgba(190,234,240,0.96)_42%,#fff_59%)]"
        />
        <motion.div
          data-still
          style={{ y: visionY, opacity: visionOpacity }}
          className="pointer-events-none absolute inset-0 flex items-center pb-[6vh]"
        >
          <div className="wrap">
            <h2 className={visionTitle}>Our vision</h2>
            <ScrollText progress={words} className={visionText}>{VISION}</ScrollText>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function Opening() {
  if (!useReducedMotion()) return <Scene />;
  return (
    <>
      <section className="relative min-h-[calc(100svh-68px)] overflow-hidden bg-[#030d1e]">
        <Wallpaper />
        <Headline />
      </section>
      <section className="section-y">
        <div className="wrap">
          <h2 className={visionTitle}>Our vision</h2>
          <p className={visionText}>{VISION}</p>
        </div>
      </section>
    </>
  );
}
