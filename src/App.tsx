import { useEffect, useLayoutEffect } from "react";
import { usePageMotion } from "./motion";
import { useRoute } from "./router";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Books from "./pages/Books";
import Pulse from "./pages/Pulse";
import CyberSecurity from "./pages/CyberSecurity";
import AiSolutions from "./pages/AiSolutions";
import ContactPage from "./pages/ContactPage";
import NotFound from "./pages/NotFound";

/** Each page with its browser-tab title. Titles match the ones in the pages' own HTML files. */
const PAGES: Record<string, [() => any, string]> = {
  "/": [Home, "NightWind Ops | AI solutions and cyber security"],
  "/strata-books": [Books, "STRATA-Books | Accounting software for growing businesses"],
  "/strata-pulse": [Pulse, "STRATA-Pulse | Time attendance software"],
  "/cyber-security": [CyberSecurity, "Cyber security services | NightWind Ops"],
  "/ai-solutions": [AiSolutions, "AI solutions, web and mobile apps | NightWind Ops"],
  "/contact": [ContactPage, "Contact | NightWind Ops"],
};

/** The large pictures at the top of each page, fetched early so they are ready when a page opens. */
const FIRST_PICTURES = ["/night-wind.jpg", "/strata/dashboard.jpg", "/attendance/dashboard.jpg"];

export default function App() {
  const { path, visit } = useRoute();
  const [Page, title] = PAGES[path] ?? [NotFound, "Page not found | NightWind Ops"];

  usePageMotion(visit);
  useLayoutEffect(() => {
    document.title = title;
  }, [title]);
  useEffect(() => {
    const timer = setTimeout(() => FIRST_PICTURES.forEach((src) => (new Image().src = src)), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex min-h-svh flex-col font-sans antialiased">
      <Header key={`header-${visit}`} path={path} />
      <main key={visit} tabIndex={-1} className="min-w-0 flex-1 outline-none">
        <Page />
      </main>
      <Footer />
    </div>
  );
}
