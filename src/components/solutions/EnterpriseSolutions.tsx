"use client";

import { useState } from "react";
import { portfolio } from "@/data/portfolio";

import CategoryFilter from "./CategoryFilter";
import SolutionCard from "./SolutionCard";

export default function EnterpriseSolutions() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredSolutions =
    selectedCategory === "All"
      ? portfolio.solutions
      : portfolio.solutions.filter(
          (solution) =>
            solution.category === selectedCategory
        );

  return (
    <section
      id="projects"
      className="py-28 bg-slate-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <p className="uppercase tracking-[0.3em] text-blue-600 font-semibold">
            Enterprise Solutions
          </p>

          <h2 className="text-5xl font-bold mt-6">
            Software That Solves Real Business Problems
          </h2>

          <p className="mt-8 max-w-3xl mx-auto text-slate-600 leading-8">
            A collection of enterprise software,
            ERP integrations,
            financial platforms,
            web applications,
            and business automation solutions
            built for organizations across different industries.
          </p>

        </div>

        <CategoryFilter
          selected={selectedCategory}
          onChange={setSelectedCategory}
        />

        <div className="grid lg:grid-cols-2 gap-10">

          {filteredSolutions.map((solution) => (
            <SolutionCard
              key={solution.id}
              {...solution}
            />
          ))}

        </div>

      </div>
    </section>
  );
}