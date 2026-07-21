"use client";

import { portfolio } from "@/data/portfolio";
import FeatureCard from "./FeatureCard";

export default function WhyWorkWithMe() {
  return (
    <section
      id="why-work-with-me"
      className="py-28 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-20">

          <p className="uppercase tracking-[0.3em] text-blue-600 font-semibold">
            Why Work With Me
          </p>

          <h2 className="text-5xl font-bold mt-6">
            Delivering Enterprise Software That Creates Business Value
          </h2>

          <p className="mt-8 max-w-3xl mx-auto text-slate-600 leading-8">
            I build secure, scalable, and maintainable enterprise software
            tailored to solve real business challenges. My focus is on creating
            solutions that improve efficiency, automate processes, and integrate
            seamlessly with existing business systems.
          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {portfolio.whyWorkWithMe.map((item) => (
            <FeatureCard
              key={item.title}
              title={item.title}
              description={item.description}
              icon={item.icon}
            />
          ))}

        </div>

      </div>
    </section>
  );
}