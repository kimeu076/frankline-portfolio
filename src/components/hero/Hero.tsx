"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/data/portfolio";

import Background from "./Background";
import FloatingIcons from "./FloatingIcons";
import HeroButtons from "./HeroButtons";
import HeroImage from "./HeroImage";
import ScrollIndicator from "./ScrollIndicator";
import Stats from "./Stats";
import TypingText from "./TypingText";

const hero = portfolio.hero;

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden py-32"
    >
      <Background />
      <FloatingIcons />

      <div className="max-w-7xl mx-auto px-6 w-full">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >

            <p className="uppercase tracking-[0.3em] text-blue-600 font-semibold">
              Welcome
            </p>


            <h1 className="text-5xl lg:text-7xl font-bold mt-6 leading-tight">
              {portfolio.personal.name}
            </h1>


            <div className="mt-6">
              <TypingText />
            </div>


            <p className="mt-8 text-lg text-slate-600 leading-8 max-w-xl">
              {hero.subtitle}
            </p>


            <HeroButtons />

          </motion.div>


          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >

            <HeroImage />

          </motion.div>

        </div>


        {/* STATS */}
        <div className="mt-16">
          <Stats />
        </div>


      </div>


      <ScrollIndicator />

    </section>
  );
}