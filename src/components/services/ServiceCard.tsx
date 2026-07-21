"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import IconMapper from "./IconMapper";

interface Props {
  title: string;
  description: string;
  icon: string;
}

export default function ServiceCard({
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
        duration: 0.3,
      }}
      className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-lg hover:shadow-2xl transition-all"
    >
      <div className="w-16 h-16 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
        <IconMapper icon={icon} />
      </div>

      <h3 className="text-2xl font-bold mt-6">
        {title}
      </h3>

      <p className="mt-5 text-slate-600 leading-7">
        {description}
      </p>

      <button className="mt-8 flex items-center gap-2 text-blue-600 font-semibold group-hover:gap-4 transition-all">
        Learn More
        <ArrowRight size={18} />
      </button>
    </motion.div>
  );
}