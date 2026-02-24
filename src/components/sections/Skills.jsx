import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLayerGroup } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useMemo, useRef, useState } from "react";
import { FaHtml5,FaCss3Alt, FaReact, FaWordpress } from "react-icons/fa";
import { BiLogoTypescript } from "react-icons/bi";
import { FaSquareJs } from "react-icons/fa6";
import { RiTailwindCssFill } from "react-icons/ri";
import { useInView } from "framer-motion";
import ScrollReveal from "../Scroll";

const skills = [
  { name: "HTML", value: 98, icon: <FaHtml5 size={40} /> },
  { name: "CSS", value: 92, icon: <FaCss3Alt size={40} /> },
  { name: "Java Script", value: 72, icon: <FaSquareJs size={40} /> },
  { name: "React", value: 78, icon: <FaReact size={40} /> },
  { name: "Tailwind css", value: 82, icon: <RiTailwindCssFill size={40} /> },
  { name: "Type Script", value: 88, icon: <BiLogoTypescript size={40} /> },
];

function SkillCard({ icon, value, name, start }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) {
      setCount(0);
      return;
    }

    let current = 0;
    const intervalMs = Math.max(10, Math.floor(900 / value));

    const interval = setInterval(() => {
      current += 1;
      setCount(current);
      if (current >= value) clearInterval(interval);
    }, intervalMs);

    return () => clearInterval(interval);
  }, [start, value]);

  return (
    <div
      className="
        relative h-full
        rounded-2xl p-8 text-center
        glass
        border-light
        overflow-hidden
        transition-all duration-300
        hover:-translate-y-1
      "
    >
      {/* Soft glow blob */}
      <div
        className="
          pointer-events-none absolute -top-16 -right-16
          h-40 w-40 rounded-full
          bg-[rgb(var(--glowC))]/15 blur-2xl
          opacity-0 group-hover:opacity-100
          transition-opacity duration-500
        "
      />

      <div className="flex justify-center mb-4 opacity-90">{icon}</div>

      <h3 className="text-4xl font-extrabold tracking-tight">
        {count}
        <span className="text-[rgb(var(--glowC))]">%</span>
      </h3>

      <p className="mt-2 text-[rgb(var(--muted))]">{name}</p>
    </div>
  );
}

export default function Skills() {
  const sectionRef = useRef(null);

  const inView = useInView(sectionRef, { amount: 0.25, once: true });
  const startCounters = useMemo(() => inView, [inView]);

  return (
    <section id="skills" ref={sectionRef} className="py-20 scroll-mt-28">
      <ScrollReveal>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex-1 container-x">
            {/* Heading */}
            <div
              className={`mb-12 transition-all duration-700 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <span className="text-sm tracking-widest uppercase pr-1">
                <FontAwesomeIcon icon={faLayerGroup} /> My Skill
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold mt-2">
                My Specializations
              </h2>
            </div>

            {/* Grid */}
            <div
              className="
                grid gap-6
                grid-cols-1
                sm:grid-cols-2
                md:grid-cols-3
              "
            >
              {skills.map((skill, index) => (
                <div
                  key={index}
                  className={`
                    group h-full rounded-2xl
                    card-float reveal is-visible
  
                    transition-all duration-300
                    ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
                  `}
                  style={{ transitionDelay: `${index * 120}ms` }}
                >
                  <SkillCard {...skill} start={startCounters} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}