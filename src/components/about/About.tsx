import Biography from "./Biography";
import HeroImage from "../hero/HeroImage";
import QuickFacts from "./QuickFacts";

export default function About() {
  return (
    <section
      id="about"
      className="py-28 bg-slate-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          <HeroImage />

          <Biography />

        </div>

        <QuickFacts />

      </div>
    </section>
  );
}