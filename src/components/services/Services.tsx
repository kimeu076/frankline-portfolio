"use client";

import { portfolio } from "@/data/portfolio";
import ServiceCard from "./ServiceCard";

export default function Services() {
  return (
    <section
      id="services"
      className="py-28 bg-slate-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-20">

          <p className="uppercase tracking-[0.3em] text-blue-600 font-semibold">
            Services
          </p>

          <h2 className="text-5xl font-bold mt-6">
            Helping Businesses Build Better Software
          </h2>

          <p className="mt-8 max-w-3xl mx-auto text-slate-600 leading-8">
            I provide enterprise software development, ERP integrations,
            financial systems, business automation, and modern web solutions
            that help organizations improve efficiency and accelerate growth.
          </p>

        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

          {portfolio.services.map((service) => (
            <ServiceCard
              key={service.title}
              title={service.title}
              description={service.description}
              icon={service.icon}
            />
          ))}

        </div>

      </div>
    </section>
  );
}