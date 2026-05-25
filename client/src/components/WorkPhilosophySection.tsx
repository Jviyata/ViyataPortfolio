import { motion } from "framer-motion";

const tools = [
  "Python",
  "Plotly",
  "Tableau",
  "Figma",
  "Adobe Creative Suite",
  "Replit",
  "GitHub"
];

export default function WorkPhilosophySection() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <span className="text-primary text-sm font-medium tracking-widest uppercase mb-4 block">
            Work Philosophy
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            How I Think & Work
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="space-y-6 text-lg text-gray-600 leading-relaxed mb-16"
        >
          <p>
            I believe strong products balance intelligence with clarity, empathy, and trust. I'm a hands-on contributor who enjoys working directly with data, designs, and prototypes to help turn complex capabilities into experiences people can understand and use with confidence.
          </p>
          <p>
            I work closely with engineers to understand technical constraints early, with designers to keep experiences grounded in real user needs, and with product and marketing partners to translate insights into clear value and messaging.
          </p>
          <p>
            I use data and visualization as a shared language to align teams, surface tradeoffs, and support better decisions—while continuously learning through collaboration, feedback, and iteration.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-bold text-gray-900 mb-6">Tools</h3>
          <div className="flex flex-wrap gap-3">
            {tools.map((tool, index) => (
              <span
                key={index}
                className="px-4 py-2 rounded-full bg-white/50 backdrop-blur-md border border-gray-200/50 text-gray-700 text-sm font-medium shadow-lg"
                style={{
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03), inset 0 1px 0 rgba(255, 255, 255, 0.5)'
                }}
              >
                {tool}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
