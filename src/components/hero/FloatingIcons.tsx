"use client";

import { motion } from "framer-motion";
import {
  SiPython,
  SiDjango,
  SiJavascript,
  SiReact,
  SiGit,
  SiMysql,
} from "react-icons/si";

const icons = [
  {
    Icon: SiPython,
    position: {
      top: "10%",
      left: "8%",
    },
  },
  {
    Icon: SiDjango,
    position: {
      top: "18%",
      right: "12%",
    },
  },
  {
    Icon: SiReact,
    position: {
      bottom: "25%",
      left: "15%",
    },
  },
  {
    Icon: SiJavascript,
    position: {
      bottom: "18%",
      right: "10%",
    },
  },
  {
    Icon: SiGit,
    position: {
      top: "55%",
      left: "5%",
    },
  },
  {
    Icon: SiMysql,
    position: {
      top: "60%",
      right: "5%",
    },
  },
];

export default function FloatingIcons() {
  return (
    <>
      {icons.map(({ Icon, position }, index) => (
        <motion.div
          key={index}
          className="absolute text-blue-500 opacity-30 text-4xl hidden lg:block"
          style={position}
          initial={{ y: 0 }}
          animate={{ y: [0, -15, 0] }}
          transition={{
            duration: 3 + index,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Icon />
        </motion.div>
      ))}
    </>
  );
}