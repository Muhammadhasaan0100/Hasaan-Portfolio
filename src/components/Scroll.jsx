import { useEffect, useRef, useState } from "react";

function Scroll({ children }) {
  const [scrollPercent, setScrollPercent] = useState(0);
  const [showTop, setShowTop] = useState(false);

  // reveal logic (optional wrapper mode)
  const wrapRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollPercent(percent);

      setShowTop(scrollTop > 200);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // initial set
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // If children exist, reveal them when in viewport
  useEffect(() => {
    if (!children) return;

    const el = wrapRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect(); // once
        }
      },
      { threshold: 0.2 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [children]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {children ? (
        <div
          ref={wrapRef}
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0px)" : "translateY(16px)",
            transition: "opacity 600ms ease, transform 600ms ease",
          }}
        >
          {children}
        </div>
      ) : null}

      {showTop && (
        <div
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 w-[60px] h-[60px] cursor-pointer z-50"
          aria-label="Scroll to top"
          role="button"
        >
          <svg viewBox="0 0 36 36" className="w-full h-full rotate-[-90deg]">
            <path
              d="M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="#E5E7EB"
              strokeWidth="3"
            />

            <path
              d="M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="3"
              strokeDasharray={`${scrollPercent}, 100`}
              strokeLinecap="round"
            />
          </svg>

          <div className="absolute inset-0 flex items-center justify-center text-[rgb(var(--glowC))] text-xl font-bold">
            ↑
          </div>
        </div>
      )}
    </>
  );
}

export default Scroll;