import Image from "next/image";
import { portfolio } from "@/data/portfolio";

const { personal } = portfolio;

export default function HeroImage() {
  return (
    <div className="relative flex justify-center">
      {/* Glow */}
      <div className="absolute inset-0 rounded-full bg-blue-500 blur-3xl opacity-20 animate-pulse"></div>

      <Image
        src={personal.profileImage}
        alt={personal.name}
        width={420}
        height={420}
        priority
        className="relative rounded-full border-8 border-white shadow-2xl object-cover"
      />
    </div>
  );
}