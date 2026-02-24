import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBriefcase } from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { useEffect, useRef, useState } from "react";
import boxelImg from "../../assets/boxel.jpg"
import ecommercelImg from "../../assets/ecommerce.png"

const projects = [
  {
    id: 1,
    category: "business website",
    views: "63",
    title: "High-converting Website Boxel Technology",
    image: boxelImg,
    desc: "Built a modern, responsive business website showcasing clean layout, professional design, and frontend development skills.",
  },
  {
    id: 2,
    category: "Ecommerce website",
    views: "0",
    title: "Ecommerce website",
    image: ecommercelImg,
    desc: "Comming Soon",
  },
];

function Portfolio() {
  const [openModal, setOpenModal] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  //  Scroll animation trigger
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // ESC close modal
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpenModal(false);
    };
    if (openModal) window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openModal]);

  return (
    <>
      <section id="portfolio" ref={sectionRef} className="py-20 scroll-mt-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex-1 container-x">
            {/* Heading */}
            <div className="mb-12">
              <span className="text-sm tracking-widest uppercase">
                <FontAwesomeIcon icon={faBriefcase} className="pr-1" />
                Portfolio
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold mt-2">
                Featured Projects
              </h2>
            </div>

            {/* Grid */}
            <div className="grid md:grid-cols-2 gap-8 lg:grid-cols-2">
              {projects.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveProject(item);
                    setOpenModal(true);
                  }}
                  className={`
                    group text-left
                    cursor-pointer
                    glass rounded-2xl p-5 sm:p-6
                    border-light
                    transition-all duration-700 ease-out
                    hover:-translate-y-2
                    hover:border-[rgb(var(--glowC))]/40
                    focus:outline-none
                    ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"}
                  `}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  {/* Image */}
                  <div className="relative overflow-hidden rounded-xl">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="
                        w-full object-cover
                        rounded-xl
                        transition duration-500
                        group-hover:scale-105
                      "
                    />

                    {/* Overlay */}
                    <div
                      className="
                        absolute inset-0
                        bg-gradient-to-t from-black/45 via-black/10 to-transparent
                        opacity-0 group-hover:opacity-100
                        transition duration-300
                      "
                    />

                    {/* View pill */}
                    <div
                      className="
                        absolute bottom-4 left-4
                        opacity-0 translate-y-2
                        group-hover:opacity-100 group-hover:translate-y-0
                        transition duration-300
                      "
                    >

                    </div>
                  </div>

                  {/* Meta */}
                  <div className="flex items-center justify-between mt-5 text-sm">
                    <span
                      className="
                        inline-flex items-center
                        rounded-full px-3 py-1
                        bg-[rgb(var(--glowC))]/15
                        text-[rgb(var(--glowC))] uppercase
                        border border-[rgb(var(--glowC))]/20
                      "
                    >
                      {item.category}
                    </span>

                    <span className="text-gray-600 dark:text-[rgb(var(--muted))]">
                      {item.views} views
                    </span>
                  </div>

                  <h3 className="text-xl font-bold mt-3">{item.title}</h3>

                  <p className="mt-2 text-sm text-gray-600 dark:text-[rgb(var(--muted))] line-clamp-2">
                    {item.desc}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Modal */}
      {openModal && activeProject && (
        <>
          {/* Backdrop */}
          <div
            className="
              fixed inset-0 z-[999]
              bg-black/40 backdrop-blur-2xl
              transition
            "
            onClick={() => setOpenModal(false)}
          />

          {/* Modal Box */}
          <div className="fixed inset-0 z-[1000] flex items-center justify-center px-4">
            <div
              className="
                glass
                max-w-5xl w-full
                rounded-3xl
                p-6 md:p-10
                border-light
                shadow-2xl
                relative
                animate-[modalIn_.18s_ease-out_forwards]
              "
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close */}
              <button
                onClick={() => setOpenModal(false)}
                className="
                  absolute top-4 right-4
                  w-10 h-10 rounded-full
                  glass border-light
                  flex items-center justify-center
                  hover:border-[rgb(var(--glowC))]/40
                "
                aria-label="Close"
              >
                ✕
              </button>

              <div className="grid md:grid-cols-2 gap-8 items-center">
                <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="rounded-2xl w-full object-cover"
                />

                <div>
                  <span className="text-sm uppercase text-[rgb(var(--glowC))]">
                    Featured – {activeProject.category}
                  </span>

                  <h2 className="text-3xl font-bold mt-2">
                    {activeProject.title}
                  </h2>

                  <p className="text-gray-700 dark:text-[rgb(var(--muted))] mt-4">
                    {activeProject.desc}
                  </p>

                  <div className="flex flex-wrap gap-3 mt-6">
                    <a href="https://github.com/Muhammadhasaan0100" target="_blank"> 
                    <button className="px-6 py-2 rounded-full glass shadow-lg hover:shadow-[0_0_25px_rgb(var(--glowC))]/30  transition">
                     <FontAwesomeIcon icon={faGithub} /> GitHub
                    </button>
                    </a>
                    <a href="https://www.boxeltechnology.com/" target="_blank">
                    <button className="px-6 py-2 rounded-full glass shadow-lg hover:shadow-[0_0_25px_rgb(var(--glowC))]/30 transition">
                      View Projects →
                    </button>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <style>{`
            @keyframes modalIn {
              from { opacity: 0; transform: translateY(14px) scale(0.98); }
              to   { opacity: 1; transform: translateY(0) scale(1); }
            }
          `}</style>
        </>
      )}
    </>
  );
}

export default Portfolio;