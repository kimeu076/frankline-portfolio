"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Briefcase } from "lucide-react";

import TechnologyBadge from "./TechnologyBadge";
import FeatureBadge from "./FeatureBadge";

interface Props {
  title: string;
  category: string;
  image: string;
  shortDescription: string;
  role: string;
  client: string;
  duration: string;
  status: string;
  technologies: string[];
  features: string[];
}

export default function SolutionCard({
  title,
  category,
  image,
  shortDescription,
  role,
  client,
  duration,
  status,
  technologies,
  features,
}: Props) {
  return (
    <motion.div
      whileHover={{
        y: -10,
      }}
      transition={{
        duration: 0.3,
      }}
      className="overflow-hidden rounded-3xl bg-white shadow-xl border border-slate-200"
    >
      <div className="relative h-64">

        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
        />

        <div className="absolute top-5 left-5 bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
          {category}
        </div>

        <div className="absolute top-5 right-5 bg-green-500 text-white px-4 py-2 rounded-full text-sm">
          {status}
        </div>

      </div>

      <div className="p-8">

        <h3 className="text-2xl font-bold">
          {title}
        </h3>

        <p className="mt-5 text-slate-600 leading-7">
          {shortDescription}
        </p>

        <div className="flex flex-wrap gap-6 mt-6 text-sm text-slate-500">

          <div className="flex items-center gap-2">
            <Briefcase size={18} />
            {role}
          </div>

          <div className="flex items-center gap-2">
            <Calendar size={18} />
            {duration}
          </div>

        </div>

        <p className="mt-4 font-medium">
          Client:
          <span className="text-blue-600 ml-2">
            {client}
          </span>
        </p>

        <div className="mt-8">

          <h4 className="font-semibold mb-4">
            Technologies
          </h4>

          <div className="flex flex-wrap gap-3">
            {technologies.map((tech) => (
              <TechnologyBadge
                key={tech}
                title={tech}
              />
            ))}
          </div>

        </div>

        <div className="mt-8">

          <h4 className="font-semibold mb-4">
            Key Features
          </h4>

          <div className="flex flex-wrap gap-3">
            {features.map((feature) => (
              <FeatureBadge
                key={feature}
                title={feature}
              />
            ))}
          </div>

        </div>

        <button className="mt-10 flex items-center gap-2 text-blue-600 font-semibold hover:gap-4 transition-all">
          View Case Study

          <ArrowRight size={18} />
        </button>

      </div>
    </motion.div>
  );
}