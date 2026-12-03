"use client";

import { motion } from "framer-motion";
import { ease } from "@/components/motion";

export default function HeroIntro() {
  return (
    <div className="relative z-10 mx-auto w-full max-w-[1600px] pl-14 pr-6 md:pl-24 md:pr-10 lg:pl-32 lg:pr-16">
      {/* Company name with red long dash */}
      <div className="flex items-center gap-4 md:gap-6">
        <motion.span
          className="block h-[2px] w-8 origin-left bg-red-600 md:w-12"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, ease, delay: 0.3 }}
        />
        <motion.p
          className="text-sm font-bold uppercase tracking-[0.3em] text-white md:text-lg"
          initial={{ opacity: 0, x: -20, filter: "blur(6px)" }}
          animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, ease, delay: 0.5 }}
        >
          Ojochononu Ventures Ltd
        </motion.p>
      </div>

      {/* Handwritten statement with short red arrow */}
      <motion.h1
        className="font-script mt-4 max-w-sm text-xl leading-snug text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)] md:mt-5 md:text-2xl lg:max-w-md lg:text-3xl"
        initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 1.2, ease, delay: 0.8 }}
      >
        Building the future, one strong foundation at a time
        <motion.svg
          viewBox="0 0 40 24"
          fill="none"
          aria-hidden="true"
          className="ml-4 inline-block h-5 w-7 align-middle text-red-600 md:w-8"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease, delay: 1.6 }}
        >
          <line x1="0" y1="12" x2="34" y2="12" stroke="currentColor" strokeWidth="3" />
          <polyline
            points="22,4 34,12 22,20"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.svg>
      </motion.h1>
    </div>
  );
}
