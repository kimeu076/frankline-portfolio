"use client";

import { motion } from "framer-motion";

interface Props {
  company: string;
  role: string;
  period: string;
  location: string;
  description: string;
  responsibilities: string[];
}

export default function TimelineItem({
  company,
  role,
  period,
  location,
  description,
  responsibilities,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="relative pl-10 pb-14"
    >
      <div className="absolute left-0 top-2 w-5 h-5 rounded-full bg-blue-600 border-4 border-white shadow-lg"></div>

      <div className="absolute left-2 top-2 bottom-0 w-1 bg-blue-200"></div>

      <div className="bg-white rounded-3xl shadow-xl p-8">
        <div className="flex flex-col md:flex-row md:justify-between gap-3">
          <div>
            <h3 className="text-2xl font-bold">
              {role}
            </h3>

            <p className="text-blue-600 font-semibold mt-1">
              {company}
            </p>

            <p className="text-slate-500 text-sm">
              {location}
            </p>
          </div>

          <span className="text-blue-600 font-semibold">
            {period}
          </span>
        </div>

        <p className="mt-6 text-slate-600 leading-8">
          {description}
        </p>

        <div className="grid md:grid-cols-2 gap-3 mt-8">
          {responsibilities.map((item) => (
            <div
              key={item}
              className="flex items-center gap-3"
            >
              <div className="w-2 h-2 rounded-full bg-blue-600"></div>

              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}