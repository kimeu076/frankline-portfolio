import { portfolio } from "@/data/portfolio";

const about = portfolio.about;
export default function Biography() {
  return (
    <div>
      <p className="uppercase text-blue-600 font-semibold tracking-widest">
        {about.heading}
      </p>

      <h2 className="text-5xl font-bold mt-4">
        {about.title}
      </h2>

      <p className="mt-8 leading-8 text-slate-600 whitespace-pre-line">
        {about.description}
      </p>

      <div className="grid md:grid-cols-2 gap-4 mt-10">
        {about.highlights.map((item) => (
          <div
            key={item}
            className="flex items-center gap-3"
          >
            <div className="w-3 h-3 rounded-full bg-blue-600"></div>

            <span>{item}</span>

          </div>
        ))}
      </div>
    </div>
  );
}