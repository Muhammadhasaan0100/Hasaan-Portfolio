import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDownload } from "@fortawesome/free-solid-svg-icons";
import { faLinkedinIn, faGithub } from "@fortawesome/free-brands-svg-icons";
import HasaanImg from "../../assets/hasaan.jpg";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import cvFile from "../../assets/Muhammad Hasaan Cv.pdf"

function Home() {
  // viewport animation trigger
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { amount: 0.25, once: true });
  const startAnim = useMemo(() => inView, [inView]);

  // typing effect
  const texts = ["Web Developer", "Frontend Developer", "React Developer"];
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let timer;

    const current = texts[index];

    if (!deleting && subIndex < current.length) {
      timer = setTimeout(() => setSubIndex((s) => s + 1), 120);
    } else if (deleting && subIndex > 0) {
      timer = setTimeout(() => setSubIndex((s) => s - 1), 60);
    } else if (!deleting && subIndex === current.length) {
      timer = setTimeout(() => setDeleting(true), 900);
    } else if (deleting && subIndex === 0) {
      setDeleting(false);
      setIndex((i) => (i + 1) % texts.length);
    }

    setText(current.substring(0, subIndex));

    return () => clearTimeout(timer);
  }, [subIndex, index, deleting]);

  //  motion variants (stagger)
  const wrap = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
  };

  const leftItem = {
    hidden: { opacity: 0, x: -24, y: 10 },
    show: { opacity: 1, x: 0, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
  };

  const imageItem = {
    hidden: { opacity: 0, x: 40, scale: 0.98 },
    show: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.75, ease: "easeOut" } },
  };

  return (
    <section id="home" ref={sectionRef} className="py-14 sm:py-20 scroll-mt-28  ">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="container-x">
          <div
            className="
              flex flex-col-reverse
              lg:flex-row
              items-center
              gap-10
              py-10 lg:py-20
            "
          >
            {/* LEFT CONTENT (Animated) */}
            <motion.div
              variants={wrap}
              initial="hidden"
              animate={startAnim ? "show" : "hidden"}
              className="w-full max-w-[760px] text-center lg:text-left"
            >
              <motion.span
                variants={leftItem}
                className="text-sm font-medium tracking-widest uppercase text-[rgb(var(--glowC))] lg:text-[18px]"
              >
                Welcome to my world
              </motion.span>

              <motion.h1
                variants={leftItem}
                className="mt-4 text-[26px] sm:text-[32px] lg:text-[55px] font-bold "
              >
                I’m Muhammad Hasaan <br />
                A
                <span className="text-[rgb(var(--glowC))] ml-2">
                  {text}
                  <span className="animate-pulse">|</span>
                </span>
              </motion.h1>

              <motion.p
                variants={leftItem}
                className="mt-5 text-[14px] sm:text-[15px] lg:text-[18px] text-[rgb(var(--muted))] max-w-[520px] mx-auto lg:mx-0"
              >
                A personal portfolio showcasing my web development skills,
                projects, and experience. I specialize in creating modern,
                responsive, and user-friendly websites and modern UI principles.
              </motion.p>

              <motion.div variants={leftItem} className="mt-10 flex items-center justify-center lg:justify-start gap-4">
                <a
                  href={cvFile} download
                  className="
                    inline-flex items-center justify-center gap-2
                    glass
                    rounded-full px-5 py-3 font-medium
                    shadow-lg hover:shadow-[0_0_25px_rgb(var(--glowC))]/30
                     transition
                    hover:-translate-y-0.5
                  "
                >
                  Download Cv <FontAwesomeIcon icon={faDownload} />
                </a>

                <div className="flex">
                  <a
                    href="https://www.linkedin.com/in/muhammad-hasaan-12a355362/" target="_blank"
                    className="
                      w-[36px] h-[36px] ml-[15px] rounded-full flex justify-center items-center
                      glass transition hover:-translate-y-0.5 hover:text-[rgb(var(--glowC))]
                    "
                    aria-label="LinkedIn"
                  >
                    <FontAwesomeIcon icon={faLinkedinIn} />
                  </a>

                  <a
                    href="https://github.com/Muhammadhasaan0100" target="_blank"
                    className="
                      w-[36px] h-[36px] ml-[7px] rounded-full flex justify-center items-center
                      glass transition hover:-translate-y-0.5 hover:text-[rgb(var(--glowC))]
                    "
                    aria-label="GitHub"
                  >
                    <FontAwesomeIcon icon={faGithub} />
                  </a>
                </div>
              </motion.div>
            </motion.div>

            {/* RIGHT IMAGE (Slide in from right) */}
            <motion.div
              initial="hidden"
              animate={startAnim ? "show" : "hidden"}
              variants={imageItem}
              className="w-full lg:w-1/2 flex justify-center"
            >
              <div className="glass-strong rounded-[24px] p-3 card-float">
                <img
                  src={HasaanImg}
                  alt="Hasaan"
                  className="
                    w-[320px]
                    sm:w-[320px]
                    md:w-[420px]
                    lg:w-[450px]
                    rounded-[18px]
                    object-cover
                    opacity-95
                  "
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;