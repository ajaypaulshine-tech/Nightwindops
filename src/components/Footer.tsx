import { COMPANY, NAV } from "../data/site";

export default function Footer() {
  return (
    <footer className="bg-fog py-6 text-[13px] text-ink-2">
      <div className="mx-auto w-[calc(100%-clamp(44px,6vw,120px))] flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
        <p>&copy; {new Date().getFullYear()} {COMPANY.name}</p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="py-2 hover:text-ink">
              {item.label}
            </a>
          ))}
          <a href={COMPANY.discord} target="_blank" rel="noreferrer" className="py-2 hover:text-ink">
            Discord
          </a>
        </nav>
      </div>
    </footer>
  );
}
