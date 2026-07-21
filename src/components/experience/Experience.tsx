import { portfolio } from "@/data/portfolio";
import TimelineItem from "./TimelineItem";

const { experience } = portfolio;

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-28 bg-slate-50"
    >
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center mb-20">
          <p className="uppercase tracking-widest text-blue-600 font-semibold">
            Experience
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Professional Journey
          </h2>

          <p className="text-slate-600 mt-6 max-w-3xl mx-auto">
            My experience focuses on enterprise software development,
            ERP integrations, financial systems, and secure web
            applications for organizations.
          </p>
        </div>

        <div>
          {experience.map((job) => (
            <TimelineItem
              key={job.company}
              {...job}
            />
          ))}
        </div>

      </div>
    </section>
  );
}