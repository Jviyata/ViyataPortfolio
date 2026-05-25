import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface LoadingScreenProps {
  isLoading: boolean;
  onComplete: () => void;
}

const TOTAL = 4000;

export default function LoadingScreen({ isLoading, onComplete }: LoadingScreenProps) {
  const [step, setStep] = useState(0);
  // step 0 → name animating in
  // step 1 → line + subtitle visible
  // step 2 → split exit

  useEffect(() => {
    if (!isLoading) return;
    const t1 = setTimeout(() => setStep(1), 1600);
    const t2 = setTimeout(() => setStep(2), 2900);
    const t3 = setTimeout(() => onComplete(), TOTAL);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [isLoading, onComplete]);

  const splitting = step === 2;

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-50 overflow-hidden"
          style={{ background: "#080808" }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 1 }}
        >
          {/* ── TOP HALF (splits up on exit) ── */}
          <motion.div
            className="absolute inset-x-0 top-0 flex flex-col items-center justify-end overflow-hidden"
            style={{ height: "50%" }}
            animate={splitting ? { y: "-100%" } : { y: 0 }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1], delay: 0.05 }}
          >
            <div
              className="absolute inset-0"
              style={{ background: "#080808" }}
            />
            {/* VIYATA — slides down into top half */}
            <motion.div
              className="relative pb-1 select-none"
              initial={{ y: "-110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            >
              <span
                className="block font-bold text-white leading-none tracking-tighter"
                style={{
                  fontSize: "clamp(60px, 14vw, 180px)",
                  fontFamily: "Aileron, sans-serif",
                  letterSpacing: "-0.03em",
                }}
              >
                VIYATA
              </span>
            </motion.div>
          </motion.div>

          {/* ── BOTTOM HALF (splits down on exit) ── */}
          <motion.div
            className="absolute inset-x-0 bottom-0 flex flex-col items-center justify-start overflow-hidden"
            style={{ height: "50%" }}
            animate={splitting ? { y: "100%" } : { y: 0 }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          >
            <div
              className="absolute inset-0"
              style={{ background: "#080808" }}
            />
            {/* RUTA — slides up into bottom half */}
            <motion.div
              className="relative pt-1 select-none"
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
            >
              <span
                className="block font-bold text-primary leading-none tracking-tighter"
                style={{
                  fontSize: "clamp(60px, 14vw, 180px)",
                  fontFamily: "Aileron, sans-serif",
                  letterSpacing: "-0.03em",
                }}
              >
                RUTA
              </span>
            </motion.div>
          </motion.div>

          {/* ── CENTER SEAM — green line + subtitle ── */}
          <div className="absolute inset-x-0 flex flex-col items-center z-10 pointer-events-none"
            style={{ top: "50%", transform: "translateY(-50%)" }}>

            {/* Horizontal green line */}
            <motion.div
              className="w-full overflow-hidden"
              style={{ height: 1 }}
            >
              <motion.div
                className="h-full bg-primary"
                style={{ boxShadow: "0 0 12px rgba(34,197,94,0.7)" }}
                initial={{ scaleX: 0, originX: 0.5 }}
                animate={step >= 1 ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              />
            </motion.div>

            {/* Subtitle */}
            <motion.p
              className="mt-4 text-[10px] tracking-[0.45em] uppercase font-semibold text-white/30"
              initial={{ opacity: 0 }}
              animate={step >= 1 ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              Aspiring Product Manager
            </motion.p>
          </div>

          {/* ── PROGRESS BAR ── */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-[2px]"
            style={{ background: "rgba(255,255,255,0.05)" }}
          >
            <motion.div
              className="h-full"
              style={{
                background: "linear-gradient(90deg, rgba(34,197,94,0.5), rgba(34,197,94,1))",
                boxShadow: "0 0 8px rgba(34,197,94,0.6)",
              }}
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: TOTAL / 1000 - 0.2, ease: "linear" }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
