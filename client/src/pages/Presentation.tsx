import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { projects } from "@/lib/data";

type CoverSlide = {
  type: "cover";
  title: string;
  subtitle: string;
  description: string;
};

type ProjectSlide = {
  type: "project";
} & typeof projects[0];

type ContactSlide = {
  type: "contact";
  title: string;
  email: string;
  description: string;
};

type Slide = CoverSlide | ProjectSlide | ContactSlide;

export default function Presentation() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [, setLocation] = useLocation();

  const slides: Slide[] = [
    {
      type: "cover",
      title: "Viyata Ruta",
      subtitle: "UX Designer & Visual Communication Specialist",
      description: "Portfolio Presentation"
    },
    ...projects.map(project => ({
      type: "project" as const,
      ...project
    })),
    {
      type: "contact",
      title: "Let's Connect",
      email: "hello@viyataruta.com",
      description: "Thank you for viewing my portfolio"
    }
  ];

  const totalSlides = slides.length;

  const nextSlide = () => {
    if (currentSlide < totalSlides - 1) {
      setCurrentSlide((prev) => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide((prev) => prev - 1);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        nextSlide();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prevSlide();
      } else if (e.key === "Escape") {
        setLocation("/");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentSlide, totalSlides, setLocation]);

  const currentSlideData = slides[currentSlide];

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Close Button */}
      <Button
        onClick={() => setLocation("/")}
        variant="ghost"
        size="icon"
        className="absolute top-4 right-4 z-50 text-white hover:bg-white/10"
        data-testid="button-close"
      >
        <X className="w-6 h-6" />
      </Button>

      {/* Slide Counter */}
      <div className="absolute top-4 left-4 z-50 text-white/60 text-sm" data-testid="text-slide-counter">
        {currentSlide + 1} / {totalSlides}
      </div>

      {/* Slides */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.5 }}
          className="h-screen flex items-center justify-center p-8"
        >
          {currentSlideData.type === "cover" && (
            <div className="text-center max-w-4xl">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-6xl md:text-8xl font-bold mb-6"
                data-testid="text-cover-title"
              >
                {currentSlideData.title}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-2xl md:text-3xl text-white/80 mb-4"
                data-testid="text-cover-subtitle"
              >
                {currentSlideData.subtitle}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="text-xl text-white/60"
                data-testid="text-cover-description"
              >
                {currentSlideData.description}
              </motion.p>
            </div>
          )}

          {currentSlideData.type === "project" && (
            <div className="grid md:grid-cols-2 gap-8 max-w-7xl w-full">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="relative aspect-video overflow-hidden"
              >
                <img
                  src={currentSlideData.imageUrl}
                  alt={currentSlideData.imageAlt}
                  className="w-full h-full object-cover"
                  data-testid={`img-project-${currentSlideData.id}`}
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-col justify-center"
              >
                <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid={`text-project-title-${currentSlideData.id}`}>
                  {currentSlideData.title}
                </h2>
                <div className="flex flex-wrap gap-2 mb-6">
                  {currentSlideData.tags?.map((tag: string) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-white/10 rounded-full text-sm"
                      data-testid={`tag-${tag.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-lg text-white/80 mb-6" data-testid={`text-project-description-${currentSlideData.id}`}>
                  {currentSlideData.description}
                </p>
                {currentSlideData.role && (
                  <p className="text-white/60 mb-2">
                    <span className="font-semibold">Role:</span> {currentSlideData.role}
                  </p>
                )}
                {currentSlideData.duration && (
                  <p className="text-white/60">
                    <span className="font-semibold">Duration:</span> {currentSlideData.duration}
                  </p>
                )}
              </motion.div>
            </div>
          )}

          {currentSlideData.type === "contact" && (
            <div className="text-center max-w-4xl">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-5xl md:text-7xl font-bold mb-8"
                data-testid="text-contact-title"
              >
                {currentSlideData.title}
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-3xl text-white/80 mb-6"
                data-testid="text-contact-email"
              >
                {currentSlideData.email}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="text-xl text-white/60"
                data-testid="text-contact-description"
              >
                {currentSlideData.description}
              </motion.p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation Controls */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center gap-4 z-50">
        <Button
          onClick={prevSlide}
          variant="ghost"
          size="icon"
          className="text-white hover:bg-white/10"
          disabled={currentSlide === 0}
          data-testid="button-prev"
        >
          <ChevronLeft className="w-6 h-6" />
        </Button>

        <div className="flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentSlide ? "bg-white w-8" : "bg-white/30"
              }`}
              data-testid={`button-slide-${index}`}
            />
          ))}
        </div>

        <Button
          onClick={nextSlide}
          variant="ghost"
          size="icon"
          className="text-white hover:bg-white/10"
          disabled={currentSlide === totalSlides - 1}
          data-testid="button-next"
        >
          <ChevronRight className="w-6 h-6" />
        </Button>
      </div>

      {/* Keyboard Hints */}
      <div className="absolute bottom-4 right-4 text-white/40 text-xs" data-testid="text-keyboard-hints">
        Use ← → arrow keys or click to navigate
      </div>
    </div>
  );
}
