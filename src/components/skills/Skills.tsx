"use client";

import { portfolio } from "@/data/portfolio";
import SkillCategory from "./SkillCategory";

const { skills } = portfolio;

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-28 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="uppercase tracking-widest text-blue-600 font-semibold">
            Technical Skills
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Technology Stack
          </h2>

          <p className="text-slate-600 mt-6 max-w-3xl mx-auto">
            A combination of enterprise technologies,
            backend development, ERP customization,
            database design, frontend engineering,
            and cloud-ready architectures.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          <SkillCategory
            title="Backend Development"
            skills={skills.backend}
          />

          <SkillCategory
            title="Frontend Development"
            skills={skills.frontend}
          />

          <SkillCategory
            title="Database Technologies"
            skills={skills.database}
          />

          <SkillCategory
            title="ERP Development"
            skills={skills.erp}
          />

          <SkillCategory
            title="Development Tools"
            skills={skills.tools}
          />
        </div>

      </div>
    </section>
  );
}