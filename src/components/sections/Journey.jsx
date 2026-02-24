import { useEffect, useRef, useState } from "react";

const timelineData = [
  {
    year: "2025",
    title: "Started Web Development",
    desc: "Began learning HTML, CSS & JavaScript. Built small responsive projects and explored modern UI design.",
  },
  {
    year: "2025",
    title: "Official Website",
    desc: "Built the official Boxel Technology website using HTML, CSS & JavaScript. Created responsive and modern web experiences.",
  },
  {
    year: "2025",
    title: "Practice Projects",
    desc: "Built practice projects like To-Do List, Digital Clock, Weather API app, and other interactive mini applications.",
  },
  {
    year: "2026",
    title: "Frontend Developer",
    desc: "Currently learning React.js and building real-world projects to create modern and dynamic web applications.",
  },
];

function JourneyItem({ item }) {
  const cardRef = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          observer.unobserve(el); 
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={cardRef} className="mb-14 ml-6 relative">
      {/* Circle Dot */}
      <span className="absolute -left-[38px] flex items-center justify-center w-6 h-6 bg-[rgb(var(--glowC))] rounded-full ring-5"></span>

      {/* Card */}
      <div
        className={`
          glass-strong p-6 rounded-2xl shadow-lg
          transition-all duration-700 ease-out
          hover:scale-104 hover:-translate-y-1
          ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
        `}
      >
        <span className="text-sm font-semibold text-[rgb(var(--glowC))]">
          {item.year}
        </span>
        <h3 className="text-xl font-bold mt-2">{item.title}</h3>
        <p className="text-[rgb(var(--muted))] mt-3 text-sm">{item.desc}</p>
      </div>
    </div>
  );
}

function Journey() {
  return (
    <section id="journey" className="py-20 scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex-1 container-x">
        <h2 className="text-center text-3xl lg:text-5xl font-bold mb-16">
          My <span className="text-[rgb(var(--glowC))]">Developer Journey</span>
        </h2>

        <div className="relative border-l-2 border-[rgb(var(--glowC))] ml-4">
          {timelineData.map((item, index) => (
            <JourneyItem key={index} item={item} />
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}

export default Journey;