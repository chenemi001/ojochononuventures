
"use client";

import ScrollLink from "@/components/ScrollLink";
import { motion } from "framer-motion";
import {
  AccentLine,
  ParallaxBackground,
  Reveal,
  Stagger,
  StaggerItem,
  ease,
} from "@/components/motion";
import { ArrowUpRight, MoveUpRight } from "lucide-react";
import Link from "next/link";

export default function CallToAction() {
  return (
    <section className="relative isolate overflow-hidden bg-[#101820] py-28 text-white md:py-36 lg:py-44">

      {/* Background Image */}
      <ParallaxBackground className="absolute inset-0 -z-20">
        <img
          src="/images/exterior.png"
          alt=""
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </ParallaxBackground>

      {/* Dark Overlay */}
      <div className="absolute inset-0 -z-10 bg-[#07111c]/85" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#07111c] via-[#07111c]/80 to-transparent" />

      {/* Decorative Element */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.6 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease }}
        className="pointer-events-none absolute -right-20 top-1/2 hidden h-[500px] w-[500px] -translate-y-1/2 lg:block"
      >
        <div className="h-full w-full rounded-full border border-white/10" />
      </motion.div>
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.6 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease, delay: 0.2 }}
        className="pointer-events-none absolute -right-4 top-1/2 hidden h-[350px] w-[350px] -translate-y-1/2 lg:block"
      >
        <div className="h-full w-full rounded-full border border-white/10" />
      </motion.div>

      <div className="relative mx-auto max-w-[1600px] px-6 md:px-10 lg:px-16">

        <Stagger stagger={0.14} className="max-w-4xl">
          {/* Label */}
          <StaggerItem className="mb-8 flex items-center gap-4">
            <AccentLine className="h-[2px] w-12 bg-red-500" />
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/65">
              Let&apos;s Build Something Together
            </p>
          </StaggerItem>

          {/* Heading */}
          <StaggerItem
            as="h2"
            className="text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl lg:text-[76px]"
          >
            Have a project
            <br />
            <span className="text-white/45">
              in mind?
            </span>
            <br />
            Let&apos;s make it happen.
          </StaggerItem>

          {/* Description */}
          <StaggerItem
            as="p"
            className="mt-8 max-w-2xl text-base leading-8 text-white/65 md:text-lg"
          >
            Whether you need construction services, building materials,
            property management or general business solutions, our team
            is ready to hear from you.
          </StaggerItem>

          {/* CTA Buttons */}
          <StaggerItem className="mt-11 flex flex-col gap-4 sm:flex-row">

            <ScrollLink
              href="#contact"
              className="group flex items-center justify-center gap-5 bg-red-600 px-8 py-5 text-xs font-bold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:bg-red-700"
            >
              Discuss Your Project
              <ArrowUpRight
                size={19}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </ScrollLink>

            <Link
              href="#services"
              className="flex items-center justify-center border border-white/40 px-8 py-5 text-xs font-bold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-[#101820]"
            >
              Explore Our Services
            </Link>

          </StaggerItem>
        </Stagger>

        {/* Bottom Accent */}
        <Reveal className="mt-20 flex items-center justify-between border-t border-white/20 pt-7">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">
            Ojochononu Ventures Limited
          </p>

          <MoveUpRight
            size={22}
            className="text-red-500"
          />
        </Reveal>

      </div>
    </section>
  );
}
