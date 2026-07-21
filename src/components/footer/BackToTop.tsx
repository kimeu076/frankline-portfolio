"use client";

import { ArrowUp } from "lucide-react";

export default function BackToTop() {

  const scrollTop = () => {

    window.scrollTo({

      top: 0,

      behavior: "smooth",

    });

  };

  return (

    <button
      onClick={scrollTop}
className="fixed bottom-8 right-8 w-14 h-14 rounded-full bg-blue-600 text-white shadow-xl hover:bg-blue-700 transition z-50"
    >

      <ArrowUp />

    </button>

  );

}