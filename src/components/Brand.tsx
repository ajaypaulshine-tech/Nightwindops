export default function Brand() {
  return (
    <a href="/" className="flex min-h-11 items-center gap-3 text-ink" aria-label="NightWind Ops, home">
      <img src="/mark.png" alt="" width={272} height={227} className="h-11 w-auto" />
      <span className="text-[22px] font-semibold tracking-[-0.035em] md:text-2xl">NightWind Ops</span>
    </a>
  );
}
