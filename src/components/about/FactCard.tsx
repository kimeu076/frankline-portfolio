"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

interface Props {
  title: string;
}

export default function FactCard({ title }: Props) {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.03,
      }}
      className="rounded-2xl bg-white shadow-lg border border-slate-200 p-6 flex items-center gap-3"
    >
      <CheckCircle2 className="text-blue-600" />

      <span className="font-medium">
        {title}
      </span>
    </motion.div>
  );
}