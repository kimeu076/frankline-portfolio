"use client";

import { motion } from "framer-motion";

const stats = [
  {
    value: "15+",
    label: "Projects",
  },
  {
    value: "10+",
    label: "Technologies",
  },
  {
    value: "3+",
    label: "Years Experience",
  },
  {
    value: "100%",
    label: "Commitment",
  },
];

export default function Stats() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.2 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-slate-200 bg-white/70 backdrop-blur-md p-6 shadow-md text-center"
        >
          <h3 className="text-3xl font-bold text-blue-600">
            {stat.value}
          </h3>

          <p className="mt-2 text-slate-600">
            {stat.label}
          </p>
        </motion.div>
      ))}
    </div>
  );
}