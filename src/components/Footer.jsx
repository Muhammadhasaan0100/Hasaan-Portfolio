import { FaGithub, FaLinkedinIn, FaInstagram, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-15">
      {/* Top separator glow */}
      <div className="pointer-events-none absolute inset-x-0 -top-10 h-10 bg-gradient-to-b from-transparent via-white/10 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ">
        <div className="flex-1 container-x">
          {/* Glass shell */}
          <div
            className="
            glass
            rounded-3xl
           
            border border-white/10
            backdrop-blur-2xl
            shadow-[0_20px_70px_rgba(0,0,0,0.35)]
            overflow-hidden
          "
          >
            {/* subtle gradient wash */}


            <div className="relative p-6 sm:p-10 ">
              {/* CTA strip */}


              {/* Divider */}
              <div className="my-8 h-px  border glass opacity-70" />

              {/* Links + socials */}
              <div className="grid gap-8 md:grid-cols-3">
                {/* Brand */}
                <div>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl glass border  grid place-items-center">
                      <span className=" font-bold">H</span>
                    </div>
                    <div>
                      <p className=" font-semibold leading-tight">
                        HASAN
                      </p>
                      <p className=" text-sm ">Creative Developer</p>
                    </div>
                  </div>

                  <p className="mt-4  text-sm max-w-sm opacity-70">
                    Premium portfolio experience — clean code, glass UI, smooth
                    motion, and modern aesthetics.
                  </p>
                </div>

                {/* Quick Links */}
                <div>
                  <p className=" font-semibold">Quick Links</p>
                  <ul className="mt-4 space-y-2 opacity-80">
                    {[
                      { label: "Home", href: "#home" },
                      { label: "Skills", href: "#skills" },
                      { label: "Work", href: "#portfolio" },
                      { label: "Journey", href: "#journey" },
                      { label: "Contact", href: "#contact" },
                    ].map((l) => (
                      <li key={l.href}>
                        <a
                          href={l.href}
                          className="  transition inline-flex items-center gap-2"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400/60" />
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Social */}
                <div>
                  <p className="font-semibold">Social</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {[
                      { Icon: FaGithub, label: "GitHub", href: "https://github.com/Muhammadhasaan0100" },
                      { Icon: FaLinkedinIn, label: "LinkedIn", href: "https://www.linkedin.com/in/muhammad-hasaan-12a355362/" },
                    ].map(({ Icon, label, href }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className="
                        inline-flex items-center gap-2
                        rounded-full px-4 py-2
                        glass 
                        transition
                      "
                      >
                        <Icon />
                        <span className="text-sm">{label}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom bar */}
              <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <p className=" opacity-70 text-sm">
                  © {year} Hasan. All rights reserved.
                </p>

                <p className="opacity-70 text-sm">
                  Built with React • Tailwind • Framer Motion
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
