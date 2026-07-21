"use client";

import { motion } from "framer-motion";
import IconMapper from "./IconMapper";

interface Props {
  icon: string;
  title: string;
  value: string;
  href?: string;
}

export default function ContactCard({
  icon,
  title,
  value,
  href,
}: Props) {

  const content = (
    <motion.div
      whileHover={{
        y: -6,
        scale: 1.03,
      }}

      transition={{
        duration:0.3,
      }}

className="group flex items-center gap-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-lg hover:shadow-2xl transition-all duration-300"
    >

      {/* Icon */}
      <div
        className="w-14 h-14 rounded-2xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-300"
      >

        <IconMapper icon={icon} />

      </div>


      {/* Details */}
      <div>

        <p className="text-sm text-slate-500 dark:text-slate-400">
          {title}
        </p>


        <p className="font-semibold text-slate-800 dark:text-white break-all mt-1">
          {value}
        </p>


      </div>


    </motion.div>
  );


  if(href){

    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
      >
        {content}
      </a>
    );

  }


  return content;
}