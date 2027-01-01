import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";

function Word({ text, progress, at, step }: { text: string; progress: MotionValue<number>; at: number; step: number; key?: number }) {
  const color = useTransform(progress, [at, at + step * 3], ["#c4c4c9", "#1d1d1f"]);
  return <motion.span style={{ color }}>{text} </motion.span>;
}

/**
 * A large statement whose words darken one after another as it is scrolled through.
 * Inside a pinned scene, pass `progress` (0 to 1) so the scene decides when that happens.
 */
export default function ScrollText({ children, className, progress }: {
  children: string;
  className?: string;
  progress?: MotionValue<number>;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = children.split(" ");
  const step = 1 / (words.length + 2);

  return (
    <p ref={ref} data-still className={className}>
      {still
        ? children
        : words.map((w, i) => <Word key={i} text={w} progress={progress ?? scrollYProgress} at={i * step} step={step} />)}
    </p>
  );
}
