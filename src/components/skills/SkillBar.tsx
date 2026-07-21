"use client";

import { motion } from "framer-motion";
import { IconType } from "react-icons";

interface SkillBarProps {
  name: string;
  level: number;
  icon: IconType;
  color: string;
}

export default function SkillBar({
  name,
  level,
  icon: Icon,
  color,
}: SkillBarProps) {
  return (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center gap-3">
          <Icon
            size={24}
            style={{ color }}
          />

          <span className="font-medium">
            {name}
          </span>
        </div>

        <span className="font-bold text-blue-600">
          {level}%
        </span>
      </div>

      <div className="h-3 rounded-full bg-slate-200 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{
            duration: 1.2,
          }}
          className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-400"
        />
      </div>
    </div>
  );
}