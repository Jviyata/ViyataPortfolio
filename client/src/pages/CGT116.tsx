import { motion } from "framer-motion";

export default function CGT116() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="pt-24 pb-16 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              CGT 116
            </h1>
            <p className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto">
              Computer Graphics Technology Projects
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured 3D Model */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto mb-16"
          >
            <h2 className="text-3xl font-bold mb-8 text-center">Featured 3D Model</h2>
            <div className="bg-white/5 border border-white/10 p-8">
              <div className="aspect-video overflow-hidden">
                <iframe 
                  title="vr logo" 
                  frameBorder="0" 
                  allowFullScreen 
                  mozallowfullscreen="true" 
                  webkitallowfullscreen="true" 
                  allow="autoplay; fullscreen; xr-spatial-tracking" 
                  xr-spatial-tracking="true"
                  execution-while-out-of-viewport="true"
                  execution-while-not-rendered="true"
                  web-share="true"
                  src="https://sketchfab.com/models/f90aecb42a35476a9ebcfa2f217fce71/embed?ui_theme=dark" 
                  className="w-full h-full"
                >
                </iframe>
              </div>
              <div className="mt-6 text-center">
                <h3 className="text-xl font-semibold mb-2">VR Logo 3D Model</h3>
                <p className="text-white/80 mb-3">
                  Interactive 3D VR logo model created as part of CGT 116 coursework, demonstrating 
                  advanced modeling techniques and rendering capabilities.
                </p>
                <p className="text-white/60 text-sm">
                  Created using Autodesk Maya
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Greer 3D Model */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-white/5 border border-white/10 p-8">
              <div className="aspect-video overflow-hidden">
                <iframe 
                  title="greer" 
                  frameBorder="0" 
                  allowFullScreen 
                  allow="autoplay; fullscreen; xr-spatial-tracking" 
                  src="https://sketchfab.com/models/1b1564b6eeac4cbc99dc6cdeb9eb0f3c/embed?ui_theme=dark" 
                  className="w-full h-full"
                >
                </iframe>
              </div>
              <div className="mt-6 text-center">
                <h3 className="text-xl font-semibold mb-2">SF Based Montessori Table</h3>
                <p className="text-white/80 mb-3">
                  3D model created as part of CGT 116 coursework.
                </p>
                <p className="text-white/60 text-sm">
                  by <a href="https://sketchfab.com/viyataruta" target="_blank" rel="nofollow" className="text-[#1CAAD9] hover:underline">viyataruta</a> on <a href="https://sketchfab.com" target="_blank" rel="nofollow" className="text-[#1CAAD9] hover:underline">Sketchfab</a>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}