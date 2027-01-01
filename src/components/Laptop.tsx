import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/** STRATA-Books on a laptop, growing slightly as it scrolls into place. */
export default function Laptop() {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);

  return (
    <div ref={ref} data-rise="zoom">
      <motion.div style={still ? undefined : { scale, transformOrigin: "50% 100%" }}>
        <div className="mx-[7%] rounded-t-[clamp(10px,2vw,26px)] bg-[#0b0b0d] p-[clamp(5px,1vw,13px)] pb-0 ring-1 ring-black/20">
          <img
            src="/strata/dashboard.jpg"
            width={1176}
            height={784}
            alt="STRATA-Books dashboard showing cash, receivables, payables, stock value and monthly profit"
            className="w-full rounded-t-[clamp(6px,1.2vw,14px)]"
          />
        </div>
        <div className="h-[clamp(9px,1.7vw,20px)] rounded-b-[clamp(8px,1.6vw,20px)] bg-linear-to-b from-[#e3e4e7] to-[#a4a6ab]">
          <div className="mx-auto h-[45%] w-[15%] rounded-b-lg bg-[#b3b5ba]" />
        </div>
      </motion.div>
    </div>
  );
}
