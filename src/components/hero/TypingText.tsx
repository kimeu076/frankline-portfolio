"use client";

import { TypeAnimation } from "react-type-animation";
import { portfolio } from "@/data/portfolio";

const { hero } = portfolio;

export default function TypingText() {
  return (
    <TypeAnimation
      sequence={[
        hero.roles[0],
        2000,
        hero.roles[1],
        2000,
        hero.roles[2],
        2000,
        hero.roles[3],
        2000,
        hero.roles[4],
        2000,
      ]}
      speed={40}
      repeat={Infinity}
      className="text-2xl md:text-3xl font-semibold text-blue-600"
    />
  );
}