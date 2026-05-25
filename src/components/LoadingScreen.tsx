import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 500); // Wait for fade exit transition
    }, 1800);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          id="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white"
        >
          <div className="flex flex-col items-center max-w-xs text-center">
            {/* Animated Logo SVG drawing itself */}
            <div className="relative w-32 h-32 mb-6">
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Triangular outline of ARCON */}
                <motion.polygon
                  points="50,12 10,88 90,88"
                  stroke="#1E9FD4"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{
                    duration: 1.2,
                    ease: "easeInOut",
                    delay: 0.1,
                  }}
                />
                
                {/* Internal structural frame representing architecture */}
                <motion.polygon
                  points="50,38 28,80 72,80"
                  stroke="#0D7EB5"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{
                    duration: 1.0,
                    ease: "easeInOut",
                    delay: 0.5,
                  }}
                />

                {/* Core cornerstone triangle block */}
                <motion.polygon
                  points="50,58 40,75 60,75"
                  fill="#6DD5F5"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 100,
                    damping: 10,
                    delay: 0.9,
                  }}
                  style={{ transformOrigin: "50px 70px" }}
                />
              </svg>
            </div>

            {/* Glowing typography display */}
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="text-2xl font-black tracking-widest text-azul-escuro font-heading"
            >
              ARCON
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ duration: 0.5, delay: 1.1 }}
              className="mt-1 text-xs uppercase tracking-[0.2em] text-cinza-medio font-subtitle-style"
            >
              Engenharia
            </motion.p>

            {/* Micro loading progress line at bottom */}
            <div className="w-40 h-[2px] mt-6 bg-gray-100 rounded-full overflow-hidden">
              <motion.div
                initial={{ left: "-100%", x: "-100%" }}
                animate={{ x: "200%" }}
                transition={{
                  repeat: Infinity,
                  duration: 1.2,
                  ease: "easeInOut",
                }}
                className="w-full h-full bg-azul-principal rounded-full"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
