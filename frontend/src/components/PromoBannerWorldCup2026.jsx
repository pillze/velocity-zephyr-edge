import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Trophy, Flame } from "lucide-react";

export default function PromoBannerWorldCup2026() {
  const [dismissed, setDismissed] = useState(false);

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20, height: 0, marginBottom: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="relative w-full overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #c1272d 0%, #f9ae36 100%)",
            borderRadius: "1rem",
          }}
        >
          {/* Subtle pattern overlay */}
          <div
            className="pointer-events-none absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, rgba(255,255,255,0.15) 0px, rgba(255,255,255,0.15) 1px, transparent 1px, transparent 12px)",
            }}
          />

          <div className="relative flex flex-col items-center justify-between gap-3 px-6 py-5 sm:flex-row sm:px-8 sm:py-6">
            {/* Left: icon + text */}
            <div className="flex items-center gap-4">
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full"
                style={{ backgroundColor: "rgba(255,255,255,0.2)" }}
              >
                <Trophy className="h-6 w-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span
                  className="font-['Sora'] text-base font-bold text-white sm:text-lg"
                  style={{ letterSpacing: "-0.16px" }}
                >
                  World Cup 2026 Egypt Specials
                </span>
                <span className="font-['IBM_Plex_Sans'] text-sm font-medium text-white/90">
                  Celebrate every goal with our limited-time fried chicken
                  bundles & golden deals!
                </span>
              </div>
            </div>

            {/* Right: CTA + dismiss */}
            <div className="flex items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold shadow-md transition-all duration-300"
                style={{
                  backgroundColor: "#ffffff",
                  color: "#c1272d",
                  fontFamily: "'IBM Plex Sans', sans-serif",
                }}
              >
                <Flame className="h-4 w-4" />
                Grab the Deal
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setDismissed(true)}
                className="flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-200"
                style={{ backgroundColor: "rgba(255,255,255,0.2)" }}
                aria-label="Dismiss promo banner"
              >
                <X className="h-4 w-4 text-white" />
              </motion.button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
