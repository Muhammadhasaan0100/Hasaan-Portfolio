import { useEffect, useState } from "react";
import Button from "./Button.jsx";

const links = [
  { label: "Home", href: "#home" },
  { label: "Skills", href: "#skills" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ active, theme, setTheme }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="container-x">
          <div className="mt-4 glass rounded-3xl px-4 py-3 flex items-center justify-between">
            
            <a href="#home" className="flex items-center gap-2">
              <span className="h-9 w-9 rounded-2xl glass grid place-items-center font-black">
                H
              </span>
              <span className="font-semibold tracking-tight">Hasaan</span>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {links.map((l) => {
                const id = l.href.slice(1);
                const isActive = active === id;
                return (
                  <a
                    key={l.href}
                    href={l.href}
                    className={`px-4 py-2 rounded-full text-sm transition-all duration-200 ${
                      isActive
                        ? "bg-white/10 backdrop-blur-md"
                        : "opacity-80 hover:opacity-100 hover:bg-white/5"
                    }`}
                  >
                    {l.label}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                className="px-4 py-2 hidden sm:inline-flex"
                as="a"
                href="#contact"
              >
                Hire me
              </Button>

              <button
                type="button"
                className="btn-ghost px-4 py-2"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                aria-label="Toggle theme"
                title="Toggle theme"
              >
                {theme === "dark" ? "Light" : "Dark"}
              </button>

              <button
                type="button"
                className="md:hidden btn-ghost px-3 py-2"
                onClick={() => setOpen((s) => !s)}
                aria-label="Menu"
              >
                {open ? "✕" : "☰"}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {open && (
            <div className="mt-3 glass rounded-3xl p-3 md:hidden">
              <div className="flex flex-col">
                {links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="px-4 py-3 rounded-2xl text-sm opacity-90 transition-all duration-200 hover:opacity-100 hover:bg-white/10"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}