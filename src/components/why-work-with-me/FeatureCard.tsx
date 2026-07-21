"use client";

import { motion } from "framer-motion";
import IconMapper from "./IconMapper";

interface Props {
  title: string;
  description: string;
  icon: string;
}

export default function FeatureCard({
  title,
  description,
  icon,
}: Props) {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.03,
      }}
      transition={{
        duration: 0.25,
      }}
className="group rounded-3xl bg-white border border-slate-200 shadow-lg hover:shadow-2xl p-8 transition-all duration-300"
    >
      <div
className="w-16 h-16 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300"
      >
        <IconMapper icon={icon} />
      </div>

      <h3 className="text-2xl font-bold mb-4">
        {title}
      </h3>

      <p className="text-slate-600 leading-7">
        {description}
      </p>
    </motion.div>
  );
}