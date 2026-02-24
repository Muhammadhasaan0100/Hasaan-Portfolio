import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Send, Clock, Sparkles, Loader2 } from "lucide-react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const ref = useRef(null);
  const formRef = useRef(null);
  const inView = useInView(ref, { amount: 0.25, once: true });

  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  //  EmailJS IDs 
  const SERVICE_ID = "service_lj42zcr";
  const TEMPLATE_ID = "template_8gnsifs";   
  const PUBLIC_KEY = "SjYRC84abJOB0riad";

  const wrap = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, staggerChildren: 0.12 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setSent(false);
    setError("");

    emailjs
      .sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      .then(() => {
        setLoading(false);
        setSent(true);
        formRef.current?.reset(); 
      })
      .catch((err) => {
        console.error("EmailJS Error:", err);
        setLoading(false);
        setError("❌ Message failed. Please try again.");
      });
  };

  return (
    <section id="contact" className="relative py-24 scroll-mt-28 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 blur-3xl opacity-20" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex-1 container-x">
          <motion.div
            ref={ref}
            variants={wrap}
            initial="hidden"
            animate={inView ? "show" : "hidden"}
          >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* FORM CARD */}
              <motion.div
                variants={item}
                className="lg:col-span-2 backdrop-blur-xl glass border-white/10 rounded-3xl p-8 sm:p-12 hover:-translate-y-2 transition-all duration-300"
              >
                <div className="mb-8">
                  <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 border border-white/10 bg-white/5">
                    <Sparkles className="h-4 w-4 text-[rgb(var(--glowC))]" />
                    <span className="text-xs tracking-widest uppercase text-[rgb(var(--glowC))]">
                      Contact
                    </span>
                  </div>
                  <p className="mt-3 text-gray-400">
                    Tell me about your project. I’ll respond with next steps.
                  </p>
                </div>

                <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                  <div className=" grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <FloatingInput name="user_name" label="Your Name" />
                    <FloatingInput name="user_phone" label="Phone Number" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <FloatingInput name="user_email" type="email" label="Your Email" />
                    <FloatingInput name="subject" label="Subject" />
                  </div>

                  <FloatingTextarea name="message" label="Your Message" />

                  <button
                    type="submit"
                    disabled={loading}
                    className="
                    w-full rounded-full py-4 font-semibold 
                    glass-strong
                    border-light
                    hover:scale-105
                    transition-all duration-300
                    shadow-lg hover:shadow-[0_0_25px_rgb(var(--glowC))]/40
                    flex items-center justify-center gap-2
                  "
                  >
                    {loading ? (
                      <>
                        Sending <Loader2 className="h-4 w-4 animate-spin" />
                      </>
                    ) : (
                      <>
                        Send Message <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>

                  {sent && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-[rgb(var(--glowC))] text-center mt-4"
                    >
                      🎉 Message Sent Successfully!
                    </motion.div>
                  )}

                  {error && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-red-400 text-center mt-4"
                    >
                      {error}
                    </motion.div>
                  )}
                </form>
              </motion.div>

              {/* SIDE INFO CARD */}
              <motion.div
                variants={item}
                className="backdrop-blur-xl glass border border-white/10 rounded-3xl p-8 hover:-translate-y-2 transition-all duration-300 h-fit"
              >
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-2xl flex items-center justify-center bg-[rgb(var(--glowC))]/15 border border-[rgb(var(--glowC))]/20">
                    <Clock className="h-5 w-5 text-[rgb(var(--glowC))]" />
                  </div>
                  <div>
                    <p className="font-semibold ">Availability</p>
                    <p className="text-sm opacity-70">Remote • Fast delivery</p>
                  </div>
                </div>

                <div className="mt-8 space-y-4">
                  <AnimatedLink
                    href="mailto:muhammadhasaan0100@gmail.com"
                    label="Email"
                    value="muhammadhasaan@gmail.com"
                  />

                  <AnimatedLink
                    href="tel:+923068039557"
                    label="Phone"
                    value="+92 306 8039557"
                  />

                  <InfoRow label="Location" value="Lahore, Pakistan" />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ================= COMPONENTS ================= */
function AnimatedLink({ href, label, value }) {
  return (
    <a
      href={href}
      className="
        group flex items-center justify-between gap-3
        rounded-2xl border-light
        px-4 py-3
        transition-all duration-300
        hover:border-[rgb(var(--glowC))]/40
        hover:-translate-y-1
      "
    >
      <span className="text-xs tracking-widest uppercase text-gray-600 dark:text-[rgb(var(--muted))]">
        {label}
      </span>
      <span className="text-sm font-medium opacity-70 group-hover:text-[rgb(var(--glowC))] transition">
        {value}
      </span>
    </a>
  );
}

function FloatingInput({ type = "text", label, name }) {
  return (
    <div className="relative">
      <input
        type={type}
        name={name}
        placeholder=" "
        required
        className="
        backdrop-blur-2xl border-light
          shadow-black/15
          shadow-2xl
          peer w-full rounded-xl px-5 pt-6 pb-2 outline-none
          focus:ring-2 focus:ring-[rgb(var(--glowC))]/40
        "
      />
      <label
        className="
          absolute left-5 top-3 text-gray-400 text-sm
          transition-all
          peer-placeholder-shown:top-4
          peer-placeholder-shown:text-base
          peer-focus:top-2
          peer-focus:text-xs
          peer-focus:text-[rgb(var(--glowC))]/40
        "
      >
        {label}
      </label>
    </div>
  );
}

function FloatingTextarea({ label, name }) {
  return (
    <div className="relative">
      <textarea
        rows="5"
        name={name}
        placeholder=" "
        required
        className="
          peer w-full rounded-xl px-5 pt-6 pb-2 resize-none outline-none
          backdrop-blur-2xl border-light
          shadow-black/15
          shadow-2xl
          focus:ring-2 focus:ring-[rgb(var(--glowC))]/40
        "
      />
      <label
        className="
          absolute left-5 top-3 text-gray-400 text-sm
          transition-all
          peer-placeholder-shown:top-4
          peer-placeholder-shown:text-base
          peer-focus:top-2
          peer-focus:text-xs
          peer-focus:text-[rgb(var(--glowC))]/40
        "
      >
        {label}
      </label>
    </div>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border-light opacity-70  px-4 py-3">
      <span className="text-xs tracking-widest uppercase ">{label}</span>
      <span className="text-sm font-medium">{value}</span>
    </div>
  );
}