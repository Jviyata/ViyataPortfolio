import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;

const categoryLabel: Record<string, string> = {
  "skyalign-app":            "UX / Mobile",
  "data-dashboard":          "Data Visualization",
  "royel-otis-tour-poster":  "Graphic Design",
  "roomsync-app":            "Product Design",
  "swiss-lockbox":           "UI/UX · Capstone",
  "sales-dashboard":         "Analytics",
  "maya-fairy-environment":  "3D · Experience Design",
};

const yearLabel: Record<string, string> = {
  "skyalign-app":            "2023",
  "data-dashboard":          "2024",
  "royel-otis-tour-poster":  "2024",
  "roomsync-app":            "2025",
  "swiss-lockbox":           "2025",
  "sales-dashboard":         "2024",
  "maya-fairy-environment":  "2025",
};

function Card({
  project,
  index,
  aspect = "16/7",
}: {
  project: typeof projects[0];
  index: number;
  aspect?: "16/7" | "4/3";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.06, ease }}
    >
      <Link href={`/project/${project.id}`}>
        <div className="group cursor-pointer">
          {/* Image container */}
          <div
            className={`relative overflow-hidden ${
              project.id === "skyalign-app" ? "bg-gray-900" : "bg-[#F5F3EF]"
            }`}
            style={{ aspectRatio: aspect }}
          >
            <img
              src={project.imageUrl}
              alt={project.imageAlt}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
            />

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6 md:p-8">
              <p className="text-white/85 text-sm md:text-base font-light leading-relaxed line-clamp-3">
                {project.description}
              </p>
            </div>

            {/* Circle arrow — top right */}
            <div className="absolute top-4 right-4 w-9 h-9 rounded-full border border-white/70 bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-400">
              <ArrowUpRight className="w-4 h-4 text-white" />
            </div>
          </div>

          {/* Below-image meta */}
          <div className="mt-3 flex items-start justify-between gap-4">
            <div>
              <p className="font-sans text-[10px] tracking-[0.22em] uppercase text-[#6B6A66] mb-1">
                {categoryLabel[project.id] ?? project.tags[0]}
              </p>
              <h3
                className="font-serif text-lg font-bold text-[#111110] group-hover:text-[hsl(80,15%,40%)] transition-colors duration-300"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {project.title}
              </h3>
            </div>
            <span className="font-sans text-xs text-[#6B6A66] mt-1 shrink-0">
              {yearLabel[project.id] ?? ""}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function PortfolioSection() {
  const p = projects.filter(pr => pr.id !== "sales-dashboard" && pr.id !== "royel-otis-tour-poster");

  return (
    <section id="portfolio" className="px-6 md:px-12 lg:px-16 py-28" style={{ background: "#FAF9F7" }}>
      <div className="max-w-[1280px] mx-auto">

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease }}
          className="flex items-end justify-between pb-8 border-b border-[#E8E4DC] mb-12"
        >
          <div>
            <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#6B6A66] mb-2">
              Selected Work
            </p>
            <h2
              className="font-serif text-4xl md:text-5xl font-bold text-[#111110]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Projects
            </h2>
          </div>
          <p className="hidden md:block font-sans text-sm font-light text-[#6B6A66] max-w-xs text-right leading-relaxed">
            UX design, data visualization,<br />and creative problem-solving.
          </p>
        </motion.div>

        {/* One project per row, full width */}
        {p.map((project, i) => (
          <div key={project.id} className="mb-8">
            <Card project={project} index={i} aspect="16/7" />
          </div>
        ))}

      </div>
    </section>
  );
}
