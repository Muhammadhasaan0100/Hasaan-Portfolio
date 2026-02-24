import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Code2, Sparkles, Rocket, BadgeCheck } from "lucide-react";
import DevVideo from "../../assets/video.mp4";

export default function AboutVideo() {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.25, once: true });

  const wrap = {
    hidden: { opacity: 0, y: 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut", staggerChildren: 0.12 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 14, scale: 0.99 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: "easeOut" } },
  };

  return (
    <section id="about" className="py-20 scroll-mt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex-1 container-x">
          <motion.div
            ref={ref}
            variants={wrap}
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            className="
              glass rounded-3xl border border-white/10
              p-6 sm:p-10 lg:p-14
              relative overflow-hidden
            "
          >
            {/* Soft glow */}
            <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[rgb(var(--glowC))]/12 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[rgb(var(--glowC))]/10 blur-3xl" />

            <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
              {/* VIDEO SIDE */}
              <motion.div variants={item} className="order-2 lg:order-1">
                <div
                  className="
                    relative rounded-3xl overflow-hidden
                    border border-white/10
                    bg-white/[0.03]
                    shadow-[0_20px_80px_rgba(0,0,0,0.18)]
                    card-float
                  "
                >
                  {/* corner badge */}
                  <div
                    className="
                      absolute top-4 left-4 z-10
                      inline-flex items-center gap-2
                      rounded-full px-4 py-2
                      border border-white/10 bg-white/[0.04]
                      text-black dark:text-white
                      backdrop-blur
                    "
                  >
                    <Sparkles className="h-4 w-4 text-[rgb(var(--glowC))]" />
                    <span className="text-xs tracking-widest uppercase">
                      About Me
                    </span>
                  </div>

                  {/* Video */}
                  <video
                    className="w-full h-[260px] sm:h-[340px] lg:h-[420px] object-cover"
                    src={DevVideo}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                  />

                  {/* bottom fade */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/35 to-transparent" />
                </div>
              </motion.div>

              {/* CONTENT SIDE */}
              <motion.div variants={item} className="order-1 lg:order-2 space-y-6">
                <div>
                  <span className="text-xs tracking-[0.35em] uppercase text-[rgb(var(--glowC))]">
                    Who I Am
                  </span>
                  <h2 className="mt-3 text-3xl lg:text-4xl font-bold leading-tight ">
                    Building modern, fast & clean web experiences.
                  </h2>
                  <p className="mt-4 text-gray-700 dark:text-[rgb(var(--muted))]">
                    I’m a frontend-focused developer who loves crafting responsive UI,
                    smooth animations, and performance-friendly web apps using React and
                    modern UI principles.
                  </p>
                </div>

                {/* Feature chips */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Feature
                    icon={<Code2 className="h-5 w-5 text-[rgb(var(--glowC))]" />}
                    title="Clean UI"
                    desc="Modern, responsive layouts with strong design principles."
                  />
                  <Feature
                    icon={<Rocket className="h-5 w-5 text-[rgb(var(--glowC))]" />}
                    title="Fast Performance"
                    desc="Optimized components + best practices."
                  />
                  <Feature
                    icon={<BadgeCheck className="h-5 w-5 text-[rgb(var(--glowC))]" />}
                    title="Reliable Development"
                    desc="Clean structure and reusable components.."
                  />
                  <Feature
                    icon={<Sparkles className="h-5 w-5 text-[rgb(var(--glowC))]" />}
                    title="Continuous Learning"
                    desc="Currently learning React.js and building practical projects."
                  />
                </div>

                {/* CTA row */}
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href="#portfolio"
                    className="
                      inline-flex items-center justify-center
                      rounded-full px-5 py-3
                      glass
                      transition
                    "
                  >
                    View Projects →
                  </a>
                  <a
                    href="#contact"
                    className="
                      inline-flex items-center justify-center
                      rounded-full px-5 py-3
                      glass
                    "
                  >
                    Hire Me
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Feature({ icon, title, desc }) {
  return (
    <div
      className="
        rounded-2xl p-5
        glass
        border border-white/10
        overflow-hidden
        hover:border-white/20 transition
      "
    >
      <div className="flex items-start gap-3">
        <div
          className="
            h-10 w-10 rounded-xl
            flex items-center justify-center
            bg-[rgb(var(--glowC))]/15 border border-[rgb(var(--glowC))]/20
          "
        >
          {icon}
        </div>
        <div>
          <p className="font-semibold">{title}</p>
          <p className="text-sm mt-1 text-gray-700 dark:text-[rgb(var(--muted))]">
            {desc}
          </p>
        </div>
      </div>
    </div>
  );
}