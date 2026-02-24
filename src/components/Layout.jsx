import { useEffect, useMemo, useState } from "react";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0] || "home");

  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length) return;

    const setFromHash = () => {
      const hash = window.location.hash?.replace("#", "");
      if (hash && ids.includes(hash)) setActive(hash);
    };

    // click/hash navigation sync
    window.addEventListener("hashchange", setFromHash);
    setFromHash();

    const io = new IntersectionObserver(
      (entries) => {
        // if near top, keep Home active
        if (window.scrollY < 80) {
          setActive("home");
          return;
        }

        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) =>
              (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0)
          )[0];

        if (visible?.target?.id) setActive(visible.target.id);
      },
      {
        root: null,
        // navbar fixed hai: top ko thora ignore + mid screen ko focus
        rootMargin: "-30% 0px -55% 0px",
        threshold: [0.08, 0.18, 0.3, 0.45, 0.6],
      }
    );

    els.forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      window.removeEventListener("hashchange", setFromHash);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ids.join("|")]);

  return active;
}

export default function Layout({ children }) {
  const sectionIds = useMemo(
    () => ["home", "skills", "portfolio", "journey", "contact"],
    []
  );

  const active = useActiveSection(sectionIds);

  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark" || saved === "light") return saved;

    return window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <div className="min-h-screen">
      <div className="bg-3d" />
      <Navbar active={active} theme={theme} setTheme={setTheme} />

      {/* fixed navbar spacing */}
      <main className="pt-24">{children}</main>
      < Footer />
    </div>
  );
}
