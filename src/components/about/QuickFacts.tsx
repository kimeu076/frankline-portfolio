import FactCard from "./FactCard";
import { portfolio } from "@/data/portfolio";

const { about } = portfolio;

export default function QuickFacts() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
      {about.facts.map((fact) => (
        <FactCard key={fact} title={fact} />
      ))}
    </div>
  );
}