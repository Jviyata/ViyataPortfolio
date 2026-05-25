import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import profilePhoto from "@assets/herophoto_1779299356946.png";

const ease = [0.22, 1, 0.36, 1] as const;

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease },
  };
}

export default function HeroSection() {
  return (
    <section
      className="min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-16 pt-24 pb-16"
      style={{ background: "#FAF9F7" }}
    >
      <div className="max-w-[1280px] mx-auto w-full">

        {/* Label */}
        <motion.p
          {...fadeUp(0.1)}
          className="font-sans text-xs tracking-[0.3em] uppercase text-[#6B6A66] mb-10"
        >
          Portfolio — 2026
        </motion.p>

        {/* Name block */}
        <div className="overflow-hidden pb-3">
          <motion.h1
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease }}
            className="font-serif leading-[0.9] tracking-tight text-[#111110]"
            style={{
              fontSize: "clamp(52px, 9vw, 140px)",
              fontFamily: "'Playfair Display', Georgia, serif",
            }}
          >
            Viyata Ruta
          </motion.h1>
        </div>

        {/* Divider — photo bottom-anchored to this line */}
        <div className="relative">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.5, ease }}
            className="h-px bg-[#E8E4DC] my-8 origin-left"
          />

          {/* Photo — feet sit on the line */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.3, ease }}
            className="hidden md:block absolute right-0 pointer-events-none select-none"
            style={{
              bottom: 0,               /* bottom edge = the divider line */
              width: "clamp(200px, 24vw, 380px)",
            }}
          >
            <img
              src={profilePhoto}
              alt="Viyata Ruta"
              className="w-full object-contain object-bottom"
              draggable={false}
            />
          </motion.div>
        </div>

        {/* Bottom row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-end">
          <div>
            <motion.p
              {...fadeUp(0.55)}
              className="font-sans text-xs tracking-[0.3em] uppercase text-[#6B6A66] mb-4"
            >
              Aspiring Product Manager
            </motion.p>
            <motion.p
              {...fadeUp(0.65)}
              className="font-sans text-xl md:text-2xl font-light text-[#111110] leading-[1.6] mb-8"
            >
              Background in data visualization and UX-informed design, with a minor in studio arts.
            </motion.p>
            <motion.div {...fadeUp(0.75)} className="flex gap-3 flex-wrap">
              <button
                onClick={() => document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" })}
                className="font-sans px-7 py-3 bg-[#111110] text-[#FAF9F7] text-sm font-medium tracking-wide hover:opacity-80 transition-opacity duration-300"
              >
                View Work
              </button>
              <a
                href="mailto:viyataruta@gmail.com"
                className="font-sans px-7 py-3 border border-[#111110] text-[#111110] text-sm font-medium tracking-wide hover:bg-[#111110] hover:text-[#FAF9F7] transition-all duration-300"
              >
                Get in Touch
              </a>
            </motion.div>
          </div>

          <motion.div {...fadeUp(0.7)}>
            <p className="font-sans text-base font-light text-[#6B6A66] leading-relaxed">
              Experienced in using behavioral and emotional data to frame problems, prioritize opportunities, and inform user-centered product decisions. Graduating in 2026.
            </p>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          {...fadeUp(1.0)}
          className="mt-12 flex items-center gap-2 text-[#6B6A66]"
        >
          <ArrowDown className="w-4 h-4 animate-bounce" />
          <span className="font-sans text-xs tracking-widest uppercase">Scroll</span>
        </motion.div>

      </div>
    </section>
  );
}
