import { motion } from "framer-motion";
import { ArrowLeft, Mail, MapPin, Linkedin, Download, Globe } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

const green = "#16a34a";
const greenLight = "#22c55e";
const greenBg = "#f0fdf4";

export default function Resume() {
  return (
    <div className="resume-print-root min-h-screen bg-gray-50 print:bg-white">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 print:hidden">
        <div className="max-w-5xl mx-auto px-6 py-3 flex justify-between items-center">
          <Link href="/">
            <Button variant="ghost" size="sm" className="text-gray-600 hover:text-gray-900 hover:bg-gray-100">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Portfolio
            </Button>
          </Link>
          <Button
            size="sm"
            className="text-white font-semibold"
            style={{ backgroundColor: green }}
            onClick={() => window.print()}
          >
            <Download className="w-4 h-4 mr-2" />
            Download PDF
          </Button>
        </div>
      </nav>

      <div className="resume-print-wrapper max-w-5xl mx-auto px-6 pt-20 pb-12 print:pt-0 print:pb-0">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="resume-card bg-white shadow-sm print:shadow-none overflow-hidden"
        >
          {/* HEADER */}
          <header className="resume-header-print bg-gradient-to-r from-black to-gray-900 text-white px-8 py-6">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold tracking-tight mb-1">Viyata Ruta</h1>
                <p className="font-medium text-lg" style={{ color: greenLight }}>
                  Product Designer · New Grad 2026
                </p>
              </div>
              <div className="flex flex-wrap gap-4 text-sm text-slate-300">
                <a href="mailto:viyataruta@gmail.com" className="flex items-center gap-1.5 hover:text-white transition-colors">
                  <Mail className="w-3.5 h-3.5" />
                  viyataruta@gmail.com
                </a>
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  West Lafayette, IN
                </span>
                <a href="https://linkedin.com/in/viyata-ruta" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-white transition-colors">
                  <Linkedin className="w-3.5 h-3.5" />
                  linkedin.com/in/viyata-ruta
                </a>
                <a href="https://viyataruta.replit.app" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-white transition-colors font-semibold" style={{ color: greenLight }}>
                  <Globe className="w-3.5 h-3.5" />
                  viyataruta.replit.app
                </a>
              </div>
            </div>
          </header>

          <div className="p-7 space-y-6">
            {/* SUMMARY */}
            <section>
              <p className="text-gray-700 leading-relaxed text-base border-l-2 pl-4" style={{ borderColor: green }}>
                Product designer with end-to-end experience spanning user research, wireframing, high-fidelity Figma prototyping, and design systems. Background in data visualization and studio arts informs a visual vocabulary built for complex, information-dense interfaces. Comfortable collaborating with engineering teams, translating technical constraints into clear user flows, and defending design rationale through research evidence. Graduating May 2026.
              </p>
            </section>

            <div className="grid md:grid-cols-3 gap-6">
              {/* LEFT COLUMN */}
              <div className="md:col-span-2 space-y-6">

                {/* EXPERIENCE */}
                <section>
                  <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider border-b-2 border-slate-200 pb-2 mb-4">
                    Experience
                  </h2>

                  <div className="space-y-5">
                    {/* Skylo */}
                    <div className="resume-entry">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-semibold text-gray-900">UX Design Intern</h3>
                        <span className="text-xs text-gray-500 whitespace-nowrap ml-2">Jun 2023 – Aug 2023</span>
                      </div>
                      <p className="text-sm font-medium mb-2" style={{ color: green }}>Skylo Technologies — Mountain View, CA</p>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li className="flex gap-2"><span style={{ color: green }}>•</span>Led full design cycle — discovery interviews, competitive audit, wireframes, high-fidelity Figma prototypes — for a satellite-connected mobile navigation product</li>
                        <li className="flex gap-2"><span style={{ color: green }}>•</span>Conducted 15+ user interviews and usability sessions; synthesized findings into prioritized insight reports shared across product and engineering</li>
                        <li className="flex gap-2"><span style={{ color: green }}>•</span>Achieved 25% improvement in task-completion rate through iterative testing and redesign of core navigation flows</li>
                        <li className="flex gap-2"><span style={{ color: green }}>•</span>Partnered directly with engineers to align component specs, review implementations, and resolve edge-case interactions</li>
                        <li className="flex gap-2"><span style={{ color: green }}>•</span>Ensured WCAG 2.1 AA compliance for outdoor low-contrast environments; documented accessible color and contrast guidelines in shared design system</li>
                      </ul>
                    </div>

                    {/* Fuse Apartments */}
                    <div className="resume-entry">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-semibold text-gray-900">Experience Team Member</h3>
                        <span className="text-xs text-gray-500 whitespace-nowrap ml-2">Sep 2025 – Feb 2026</span>
                      </div>
                      <p className="text-sm font-medium mb-2" style={{ color: green }}>Fuse Apartments — West Lafayette, IN</p>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li className="flex gap-2"><span style={{ color: green }}>•</span>Created social content strategy for resident engagement, applying visual communication principles to digital channels</li>
                        <li className="flex gap-2"><span style={{ color: green }}>•</span>Observed and addressed resident friction points; translated qualitative feedback into actionable community improvements</li>
                      </ul>
                    </div>

                    {/* Purdue Ambassador */}
                    <div className="resume-entry">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-semibold text-gray-900">Student Ambassador — Executive Liaison</h3>
                        <span className="text-xs text-gray-500 whitespace-nowrap ml-2">Aug 2022 – May 2024</span>
                      </div>
                      <p className="text-sm font-medium mb-2" style={{ color: green }}>Purdue University — West Lafayette, IN</p>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li className="flex gap-2"><span style={{ color: green }}>•</span>Served as strategic liaison between student body and industry executives, facilitating communication and programming</li>
                        <li className="flex gap-2"><span style={{ color: green }}>•</span>Planned and ran high-visibility events; coordinated logistics across cross-functional student and administrative teams</li>
                      </ul>
                    </div>
                  </div>
                </section>

                {/* KEY PROJECTS */}
                <section>
                  <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider border-b-2 border-slate-200 pb-2 mb-4">
                    Key Projects
                  </h2>

                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className="font-semibold text-gray-900">SkyAlign — Satellite Navigation App</h3>
                        <div className="flex gap-1.5 flex-wrap justify-end">
                          <span className="text-xs px-2 py-0.5 rounded" style={{ backgroundColor: greenBg, color: green }}>End-to-End UX</span>
                          <span className="text-xs px-2 py-0.5 rounded" style={{ backgroundColor: greenBg, color: green }}>Figma</span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">Designed full interface for a satellite-connected outdoor navigation product — user research, information architecture, component system, and WCAG-compliant visual design. Delivered prototype directly to engineering for development handoff.</p>
                    </div>

                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className="font-semibold text-gray-900">Swiss Lock Box — Capstone Web Application</h3>
                        <div className="flex gap-1.5 flex-wrap justify-end">
                          <span className="text-xs px-2 py-0.5 rounded" style={{ backgroundColor: greenBg, color: green }}>UI/UX Lead</span>
                          <span className="text-xs px-2 py-0.5 rounded" style={{ backgroundColor: greenBg, color: green }}>Cross-functional</span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">Led UI/UX design for a 4-person capstone team (2 web engineers, 1 animator). Defined interaction patterns, ran critique sessions, and ensured design-to-code fidelity. Live at swisslockbox.vercel.app.</p>
                    </div>

                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className="font-semibold text-gray-900">Emotion-Aware Music Dashboard</h3>
                        <div className="flex gap-1.5 flex-wrap justify-end">
                          <span className="text-xs px-2 py-0.5 rounded" style={{ backgroundColor: greenBg, color: green }}>Data Viz</span>
                          <span className="text-xs px-2 py-0.5 rounded" style={{ backgroundColor: greenBg, color: green }}>Streamlit · Plotly</span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">Built an interactive research dashboard visualizing music-emotion correlations from 181 participants and 3,031 annotations. Designed to surface qualitative insight through quantitative visual patterns.</p>
                    </div>
                  </div>
                </section>
              </div>

              {/* RIGHT COLUMN */}
              <div className="space-y-6">

                {/* EDUCATION */}
                <section>
                  <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider border-b-2 border-slate-200 pb-2 mb-4">
                    Education
                  </h2>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm">B.S. Data Visualization</h3>
                    <p className="text-sm font-medium" style={{ color: green }}>Purdue University</p>
                    <p className="text-xs text-gray-500">Minor: Studio Arts</p>
                    <p className="text-xs text-gray-500 mt-1">Graduating in 2026</p>
                  </div>
                </section>

                {/* SKILLS */}
                <section>
                  <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider border-b-2 border-slate-200 pb-2 mb-4">
                    Skills
                  </h2>
                  <div className="space-y-3">
                    <div>
                      <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1.5">Design</h4>
                      <div className="flex flex-wrap gap-1.5">
                        {["Figma", "Wireframing", "Prototyping", "Design Systems", "Interaction Design", "Visual Design"].map(s => (
                          <span key={s} className="text-xs px-2 py-1 rounded" style={{ backgroundColor: greenBg, color: green }}>{s}</span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1.5">Research</h4>
                      <div className="flex flex-wrap gap-1.5">
                        {["User Interviews", "Usability Testing", "Contextual Inquiry", "Synthesis & Insight", "WCAG / Accessibility"].map(s => (
                          <span key={s} className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded">{s}</span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1.5">Technical</h4>
                      <div className="flex flex-wrap gap-1.5">
                        {["HTML", "CSS", "JavaScript", "TypeScript", "React", "Python", "SQL", "Tableau", "Streamlit"].map(s => (
                          <span key={s} className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded">{s}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>

                {/* CERTIFICATION */}
                <section>
                  <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider border-b-2 border-slate-200 pb-2 mb-4">
                    Certification
                  </h2>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm">Google UX Design Certificate</h3>
                    <p className="text-xs text-gray-500">Google · Dec 2022</p>
                  </div>
                </section>

                {/* COURSEWORK */}
                <section>
                  <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider border-b-2 border-slate-200 pb-2 mb-4">
                    Relevant Coursework
                  </h2>
                  <ul className="text-xs text-gray-600 space-y-1">
                    <li>UI Design Principles</li>
                    <li>Data Visualization Methods</li>
                    <li>Visual Communication Design</li>
                    <li>Human-Computer Interaction</li>
                    <li>Design I, II, III</li>
                    <li>Digital Imaging</li>
                  </ul>
                </section>

                {/* PORTFOLIO NOTE */}
                <section>
                  <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider border-b-2 border-slate-200 pb-2 mb-4">
                    Portfolio
                  </h2>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Full case studies available at{" "}
                    <a href="https://viyataruta.replit.app" className="font-semibold" style={{ color: green }}>
                      viyataruta.replit.app
                    </a>
                  </p>
                </section>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
