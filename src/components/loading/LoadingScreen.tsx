"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: 0.8,
            },
          }}
          className="fixed inset-0 bg-slate-950 z-[9999] flex flex-col items-center justify-center"
        >
          <motion.h1
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            className="text-5xl font-bold text-white"
          >
            Frankline Kimeu Mutwa
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: 0.3,
            }}
            className="text-slate-400 mt-6"
          >
            Full Stack Software Developer
          </motion.p>

          <div className="w-72 h-2 rounded-full bg-slate-700 mt-12 overflow-hidden">

            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{
                duration: 1.6,
              }}
              className="h-full bg-blue-600"
            />

          </div>

          <p className="text-slate-500 mt-6">
            Initializing Portfolio...
          </p>

        </motion.div>
      )}
    </AnimatePresence>
  );
}