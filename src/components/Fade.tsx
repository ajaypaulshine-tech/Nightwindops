/** Colours a full-width section can have, and the light each one passes through on the way from white. */
const TONES = {
  white: ["#ffffff"],
  fog: ["#ffffff", "#fdfdfe", "#f8f8fa", "#f5f5f7"],
  peach: ["#ffffff", "#fffaf6", "#ffefe3", "#ffe1cb", "#ffd9bf"],
  night: ["#ffffff", "#eef9fb", "#cfecf2", "#93cddd", "#4797b6", "#1b6088", "#0a3352", "#04131f", "#000000"],
};

/**
 * Replaces the hard line between two full-width sections with a long, soft change of light.
 * It overlaps the empty space at the end of the section above and the start of the one below.
 */
export default function Fade({ from = "white", to = "white" }: { from?: keyof typeof TONES; to?: keyof typeof TONES }) {
  // Down from the first colour to white or pale grey, then up into the second; white itself adds nothing.
  const stops = from === "night" && to === "fog"
    ? [...TONES.night.slice(2).reverse(), "#f5f5f7"]
    : [...[...TONES[from]].reverse(), ...TONES[to].slice(1)];
  const dark = from === "night" || to === "night";

  return (
    <div
      aria-hidden="true"
      style={{ backgroundImage: `linear-gradient(180deg, ${stops.join(", ")})` }}
      className={`pointer-events-none relative -my-[clamp(36px,5vw,72px)] ${dark ? "h-[clamp(340px,62vh,640px)]" : "h-[clamp(220px,38vh,400px)]"}`}
    />
  );
}
