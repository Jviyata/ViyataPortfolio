import { motion } from "framer-motion";
import { Linkedin, FileText, Mail } from "lucide-react";
import { Link } from "wouter";
import profilePhoto from "@assets/pic_1779299230950.png";

const ease = [0.22, 1, 0.36, 1] as const;

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.7, delay, ease },
  };
}

const skills = [
  {
    title: "Product & UX",
    items: ["User Research", "Usability Testing", "Wireframing", "Prototyping", "Interaction Design", "Figma"],
  },
  {
    title: "Technical",
    items: ["HTML & CSS", "JavaScript / TypeScript", "React", "Python", "SQL", "Tableau"],
  },
  {
    title: "Design & Visualization",
    items: ["Visual Design", "Typography", "Data Visualization", "Design Systems", "Adobe Suite", "Streamlit"],
  },
];

const experience = [
  { role: "UX Design Intern", org: "Skylo Technologies", period: "Summer 2023" },
  { role: "Executive Liaison", org: "Purdue University", period: "2022 – 2024" },
  { role: "Experience Team", org: "Fuse Apartments", period: "2025 – 2026" },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="px-6 md:px-12 lg:px-16 py-28"
      style={{ background: "#F5F3EF" }}
    >
      <div className="max-w-[1280px] mx-auto">

        {/* Section label */}
        <motion.p
          {...fadeUp(0)}
          className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#6B6A66] mb-12"
        >
          About
        </motion.p>

        {/* Three-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* Col 1 — portrait (3/12) */}
          <motion.div
            {...fadeUp(0.1)}
            className="lg:col-span-3"
          >
            <div
              className="relative w-full overflow-hidden"
              style={{ aspectRatio: "3/4" }}
            >
              <img
                src={profilePhoto}
                alt="Viyata Ruta"
                className="w-full h-full object-cover object-top grayscale hover:grayscale-0 transition-all duration-700 ease-out"
              />
            </div>

            {/* Action links below photo */}
            <div className="mt-5 flex flex-col gap-2">
              <a
                href="mailto:viyataruta@gmail.com"
                className="flex items-center gap-2 font-sans text-xs text-[#6B6A66] hover:text-[#111110] transition-colors duration-300"
              >
                <Mail className="w-3.5 h-3.5" />
                viyataruta@gmail.com
              </a>
              <a
                href="https://linkedin.com/in/viyata-ruta"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-sans text-xs text-[#6B6A66] hover:text-[#111110] transition-colors duration-300"
              >
                <Linkedin className="w-3.5 h-3.5" />
                linkedin.com/in/viyata-ruta
              </a>
              <Link href="/resume">
                <span className="flex items-center gap-2 font-sans text-xs text-[#6B6A66] hover:text-[#111110] transition-colors duration-300 cursor-pointer">
                  <FileText className="w-3.5 h-3.5" />
                  View Resume
                </span>
              </Link>
            </div>
          </motion.div>

          {/* Col 2 — bio (5/12) */}
          <motion.div
            {...fadeUp(0.18)}
            className="lg:col-span-5"
          >
            <h2
              className="font-serif text-4xl md:text-5xl font-bold text-[#111110] leading-tight mb-6"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Designing with data,<br />
              <em className="not-italic" style={{ color: "hsl(80,15%,40%)" }}>creating with purpose.</em>
            </h2>
            <div className="space-y-4 font-sans font-light text-base text-[#6B6A66] leading-relaxed">
              <p className="text-lg text-[#111110] font-light italic" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                Purdue University student pursuing a career as a product designer.
              </p>
              <p>
                With a background in graphic design, typography, and branding, I create intuitive user interfaces that cater to user needs. My training in data visualization lets me turn complex information into clear, meaningful stories — and my minor in studio arts keeps every solution visually considered.
              </p>
              <p>
                I'm eager to bring a research-driven design process and cross-functional collaboration to a team working on complex, high-impact products.
              </p>
            </div>
          </motion.div>

          {/* Col 3 — education + experience sidebar (4/12) */}
          <motion.div
            {...fadeUp(0.26)}
            className="lg:col-span-4 space-y-8"
          >
            {/* Education card */}
            <div className="border border-[#E8E4DC] p-5" style={{ background: "#FAF9F7" }}>
              <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-[#6B6A66] mb-3">Education</p>
              <h4
                className="font-serif text-lg font-bold text-[#111110] mb-1"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Purdue University
              </h4>
              <p className="font-sans text-sm text-[#6B6A66]">B.S. Data Visualization</p>
              <p className="font-sans text-xs text-[#6B6A66]">Minor: Studio Arts</p>
              <p className="font-sans text-xs text-[#6B6A66] mt-2">Graduating in 2026</p>
            </div>

            {/* Experience timeline */}
            <div>
              <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-[#6B6A66] mb-4">Experience</p>
              <div className="relative pl-4 border-l border-[#E8E4DC] space-y-5">
                {experience.map((item, i) => (
                  <div key={i} className="relative">
                    <div
                      className="absolute -left-[17px] top-1.5 w-2 h-2 rounded-full border border-[#E8E4DC]"
                      style={{ background: "#FAF9F7" }}
                    />
                    <p className="font-sans text-xs text-[#6B6A66] mb-0.5">{item.period}</p>
                    <p className="font-sans text-sm font-medium text-[#111110]">{item.role}</p>
                    <p className="font-sans text-xs text-[#6B6A66]">{item.org}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Skills grid */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-5">
          {skills.map((cat, i) => (
            <motion.div
              key={cat.title}
              {...fadeUp(0.1 + i * 0.08)}
              className="p-6 border border-[#E8E4DC] hover:shadow-md transition-shadow duration-500"
              style={{ background: "#FAF9F7" }}
            >
              <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-[#6B6A66] mb-3">
                {cat.title}
              </p>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((skill) => (
                  <span
                    key={skill}
                    className="font-sans text-xs px-2.5 py-1 text-[#6B6A66]"
                    style={{ background: "#F5F3EF" }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
