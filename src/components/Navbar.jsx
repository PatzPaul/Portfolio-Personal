import { useEffect, useState } from "react";

import { navLinks, workUrl } from "../constants";
import ScrambleText from "./ScrambleText";

const sectionIds = ["hero", ...navLinks.map((link) => link.id)];

const ThemeToggle = () => {
  const [dark, setDark] = useState(
    () => typeof document !== "undefined" && document.documentElement.classList.contains("dark")
  );

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    window.dispatchEvent(new Event("themechange"));
  };

  return (
    <button
      type="button"
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggle}
      className="w-8 h-8 flex items-center justify-center text-ink hover:text-accent-700 transition-colors"
    >
      {dark ? (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="4.5" />
          <path d="M12 2v2.5M12 19.5V22M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2 12h2.5M19.5 12H22M4.2 19.8l1.8-1.8M18 6l1.8-1.8" />
        </svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
        </svg>
      )}
    </button>
  );
};

const Navbar = () => {
  const [active, setActive] = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const linkClass = (id) =>
    `nav-link cursor-pointer font-heading font-medium text-sm pb-1.5 border-b-2 transition-colors ${
      active === id
        ? "text-accent-700 border-accent"
        : "text-neutral-700 border-transparent hover:text-ink"
    }`;

  return (
    <nav className="w-full sticky top-0 z-30 bg-bg/90 backdrop-blur-sm border-b border-divider">
      <div className="max-w-[1180px] mx-auto px-6 py-3.5 flex items-center justify-between">
        <a
          href="#hero"
          className="font-heading font-semibold text-[17px] text-ink"
          onClick={() => setMobileOpen(false)}
        >
          <ScrambleText text="Masanja" />{" "}
          <span className="text-accent-700">| <ScrambleText text="Patrick" /></span>
        </a>

        <div className="flex items-center gap-6">
          <ul className="hidden sm:flex flex-row gap-7">
            {navLinks.map((link) => (
              <li key={link.id} className={linkClass(link.id)}>
                <a href={`#${link.id}`}><ScrambleText text={link.title} /></a>
              </li>
            ))}
          </ul>

          <a
            href={workUrl}
            className="hidden sm:inline-flex font-heading font-semibold text-sm bg-accent text-white px-4 py-1.5 hover:bg-accent-600 transition-colors"
          >
            <ScrambleText text="Work with me" />
          </a>

          <ThemeToggle />

          <button
            type="button"
            aria-label="Toggle menu"
            className="sm:hidden flex flex-col gap-[5px]"
            onClick={() => setMobileOpen((open) => !open)}
          >
            <div
              className="hamburger-line"
              style={
                mobileOpen ? { transform: "translateY(3.5px) rotate(45deg)" } : undefined
              }
            />
            <div
              className="hamburger-line"
              style={
                mobileOpen ? { transform: "translateY(-3.5px) rotate(-45deg)" } : undefined
              }
            />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="sm:hidden flex flex-col border-t border-divider bg-bg">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="px-6 py-3.5 border-b border-divider font-heading text-sm text-ink"
              onClick={() => setMobileOpen(false)}
            >
              {link.title}
            </a>
          ))}
          <a
            href={workUrl}
            className="px-6 py-3.5 font-heading text-sm font-semibold text-accent-700"
          >
            Work with me →
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
