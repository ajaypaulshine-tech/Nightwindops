import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import ScrollText from "./ScrollText";

const HEADER = 68; // height of the site header, which scenes pin themselves under

/** Light that rises over the opening: clear at the top, then the page's own colour, then a full screen of white. */
const LIGHT = {
  blue: ["40,140,185", "95,195,215", "190,234,240"],
  teal: ["110,205,208", "150,222,224", "206,240,240"],
  peach: ["255,176,124", "255,203,166", "255,234,218"],
};
const gradient = ([deep, mid, pale]: string[]) =>
  `linear-gradient(180deg, rgba(${deep},0) 0%, rgba(${deep},0.35) 14%, rgba(${mid},0.75) 28%, rgba(${pale},0.96) 42%, #fff 59%)`;

type Props = {
  /** The opening section: its background and text colour. */
  className: string;
  children: ReactNode;
  light: keyof typeof LIGHT;
  /** What the light brings up: a small heading and a large statement. */
  title: string;
  titleClass?: string;
  text: string;
  id?: string;
};

const textClass = "mt-4 text-[clamp(1.9rem,4.8vw,5.25rem)] leading-[1.12] font-semibold tracking-[-0.035em]";

/**
 * The home page's opening transition for any page. The opening scrolls normally until its lower edge is reached and
 * then holds still while daylight rises over it and carries in the statement, so no edge between the two is seen.
 */
function Scene({ className, children, light, title, titleClass = "text-teal", text, id }: Props) {
  const section = useRef<HTMLElement>(null);
  const opening = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState(HEADER);
  const range = useMotionValue([0, 1]); // scroll positions where the scene starts and ends

  useLayoutEffect(() => {
    const measure = () => {
      if (!section.current || !opening.current || !view.current) return;
      const pinnedAt = Math.min(HEADER, HEADER + view.current.clientHeight - opening.current.offsetHeight);
      const start = section.current.offsetTop - pinnedAt;
      setTop(pinnedAt);
      range.set([start, start + section.current.offsetHeight - opening.current.offsetHeight]);
    };
    measure();
    const sizes = new ResizeObserver(measure);
    sizes.observe(opening.current!);
    sizes.observe(section.current!);
    return () => sizes.disconnect();
  }, [range]);

  const { scrollY } = useScroll();
  const progress = useTransform([scrollY, range] as any[], ([y, [from, to]]: any[]) => Math.min(1, Math.max(0, (y - from) / (to - from))));
  const p = useSpring(progress, { stiffness: 140, damping: 30, restDelta: 0.0005 });

  const openingShown = useTransform(p, (v) => (v > 0.54 ? "hidden" : "visible"));
  const lightY = useTransform(p, [0.02, 0.5], ["40%", "-60%"]);
  const aboveOpacity = useTransform(p, [0.3, 0.5], [0, 1]);
  const textOpacity = useTransform(p, [0.34, 0.48], [0, 1]);
  const textY = useTransform(p, [0.32, 0.58], ["22vh", "0vh"]);
  const words = useTransform(p, [0.48, 0.9], [0, 1]);

  return (
    <section ref={section} className="relative">
      <div ref={opening} style={{ top }} className={`sticky min-h-[calc(100lvh-68px)] overflow-hidden ${className}`}>
        <motion.div style={{ visibility: openingShown }}>{children}</motion.div>
        {/* The part already scrolled up behind the see-through header turns white too */}
        <motion.div aria-hidden="true" style={{ opacity: aboveOpacity }} className="absolute inset-x-0 top-0 bottom-[calc(100lvh-68px)] bg-white" />
        <div ref={view} className="pointer-events-none absolute inset-x-0 bottom-0 h-[calc(100lvh-68px)] overflow-hidden">
          <motion.div
            aria-hidden="true"
            style={{ y: lightY, backgroundImage: gradient(LIGHT[light]) }}
            className="absolute inset-x-0 top-0 h-[250%]"
          />
          <motion.div
            data-still
            style={{ y: textY, opacity: textOpacity }}
            className="absolute inset-0 flex items-center pb-[6vh] text-left text-ink"
          >
            <div className="wrap">
              <h2 className={`text-[21px] font-semibold ${titleClass}`}>{title}</h2>
              <ScrollText progress={words} className={textClass}>{text}</ScrollText>
            </div>
          </motion.div>
        </div>
      </div>
      <div className="h-[170vh]" />
      {/* Where a link to the statement should land: the end of the scene */}
      {id && <div id={id} className="pointer-events-none absolute bottom-0 h-[calc(100lvh-68px)]" />}
    </section>
  );
}

export default function Daybreak(props: Props) {
  if (!useReducedMotion()) return <Scene {...props} />;
  return (
    <>
      <section className={`overflow-hidden ${props.className}`}>{props.children}</section>
      <section id={props.id} className="section-y">
        <div className="wrap">
          <h2 className={`text-[21px] font-semibold ${props.titleClass ?? "text-teal"}`}>{props.title}</h2>
          <p className={textClass}>{props.text}</p>
        </div>
      </section>
    </>
  );
}
