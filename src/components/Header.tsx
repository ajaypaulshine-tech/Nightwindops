import { useState } from "react";
import { Menu, X } from "lucide-react";
import Brand from "./Brand";
import { NAV } from "../data/site";

export default function Header({ path }: { path: string; key?: string }) {
  const [open, setOpen] = useState(false);

  // The router changes pages; the menu only has to close itself when the link leads to the page already open.
  const closeIfHere = (e: { target: EventTarget }) => {
    const link = (e.target as Element).closest("a");
    if (link && (link.pathname.replace(/\/$/, "") || "/") === path) setOpen(false);
  };

  return (
    <header onClick={closeIfHere} className={`site-header sticky top-0 z-50 ${open ? "bg-white" : "bg-white/80 backdrop-blur-xl backdrop-saturate-150"}`}>
      <div className="mx-auto w-[calc(100%-clamp(44px,6vw,120px))] flex h-[68px] items-center justify-between">
        <Brand />
        <nav aria-label="Main" className="hidden items-center gap-5 text-[15px] lg:gap-10 lg:flex">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} aria-current={item.href === `${path}/` ? "page" : undefined}
              className="py-3 text-ink/75 transition-colors hover:text-ink aria-[current=page]:font-semibold aria-[current=page]:text-ink">
              {item.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="-mr-3 grid size-11 cursor-pointer place-items-center lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Main" className="site-menu absolute inset-x-0 top-full h-[calc(100dvh-68px)] overflow-y-auto overscroll-contain bg-white lg:hidden">
          <div className="wrap pt-4 pb-8">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} className="menu-item block py-2 text-[28px] font-semibold">
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
