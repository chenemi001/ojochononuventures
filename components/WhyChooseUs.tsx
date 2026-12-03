
"use client";

import { motion } from "framer-motion";
import {
  AccentLine,
  ImageReveal,
  Reveal,
  Stagger,
  StaggerItem,
  ease,
} from "@/components/motion";
import {
  ArrowUpRight,
  ShieldCheck,
  Target,
  Handshake,
  Layers3,
  Check,
} from "lucide-react";

const advantages = [
  {
    number: "01",
    title: "Commitment to Quality",
    description:
      "We place quality at the centre of our work, with attention to detail and a focus on delivering dependable solutions.",
    icon: ShieldCheck,
  },
  {
    number: "02",
    title: "Client-Focused Approach",
    description:
      "We take time to understand our clients' requirements and work towards solutions that meet their needs.",
    icon: Handshake,
  },
  {
    number: "03",
    title: "Diverse Business Solutions",
    description:
      "Our broad range of services allows clients to access multiple business solutions through one company.",
    icon: Layers3,
  },
  {
    number: "04",
    title: "Purpose-Driven Execution",
    description:
      "We approach every engagement with responsibility, clear objectives and a commitment to getting the job done.",
    icon: Target,
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="relative overflow-hidden bg-[#101820] py-24 text-white md:py-32 lg:py-36"
    >
      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border border-white/[0.06]" />
      <div className="pointer-events-none absolute -right-20 -top-20 h-[350px] w-[350px] rounded-full border border-white/[0.06]" />

      <div className="relative mx-auto max-w-[1600px] px-6 md:px-10 lg:px-16">

        {/* Header */}
        <div className="grid gap-10 lg:grid-cols-[1fr_0.7fr] lg:items-end">
          <Stagger>
            <StaggerItem className="mb-7 flex items-center gap-4">
              <AccentLine className="h-[2px] w-12 bg-red-500" />
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/60">
                The Ojochononu Difference
              </p>
            </StaggerItem>

            <StaggerItem
              as="h2"
              className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight md:text-5xl lg:text-6xl"
            >
              Built on trust.
              <br />
              <span className="text-white/40">
                Driven by excellence.
              </span>
            </StaggerItem>
          </Stagger>

          <Reveal
            as="p"
            delay={0.25}
            className="max-w-xl text-base leading-8 text-white/60 lg:justify-self-end"
          >
            We believe strong business relationships are built on
            professionalism, quality and consistency. These principles
            guide how we work and how we serve our clients.
          </Reveal>
        </div>

        {/* Main Layout */}
        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">

          {/* Image Panel */}
          <ImageReveal
            parallax
            className="group relative min-h-[440px] overflow-hidden bg-[#24313c] md:min-h-[600px]"
            image={
              <img
                src="/images/construction-team.jpg"
                alt="Construction professionals working on a building project"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
            }
          >
            <div className="absolute inset-0 bg-gradient-to-t from-[#07111c]/90 via-[#07111c]/10 to-transparent" />

            <Reveal delay={0.6} className="absolute bottom-0 left-0 p-8 md:p-10">
              <div className="mb-5 flex items-center gap-3">
                <AccentLine delay={0.8} className="h-[2px] w-9 bg-red-500" />
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/70">
                  Our Promise
                </p>
              </div>

              <h3 className="max-w-md text-3xl font-semibold leading-tight md:text-4xl">
                Every project deserves our best.
              </h3>

              <p className="mt-4 max-w-md text-sm leading-7 text-white/70">
                We strive to make every client relationship and business
                engagement an experience built on confidence and trust.
              </p>
            </Reveal>

            <div className="absolute right-7 top-7 flex h-14 w-14 items-center justify-center border border-white/40">
              <ArrowUpRight size={24} />
            </div>
          </ImageReveal>

          {/* Advantages */}
          <div className="flex flex-col justify-center">
            {advantages.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, x: 60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.9, ease, delay: index * 0.12 }}
                  className="group grid grid-cols-[48px_1fr] gap-5 border-b border-white/15 py-8 first:pt-0 last:border-b-0"
                >
                  <span className="pt-1 text-xs font-semibold tracking-widest text-red-400">
                    {item.number}
                  </span>

                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-xl font-semibold text-white transition-colors group-hover:text-red-400 md:text-2xl">
                        {item.title}
                      </h3>

                      <motion.span
                        className="shrink-0"
                        initial={{ opacity: 0, scale: 0.4, rotate: -45 }}
                        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease, delay: 0.3 + index * 0.12 }}
                      >
                        <Icon
                          size={23}
                          strokeWidth={1.5}
                          className="text-white/40 transition-colors group-hover:text-red-400"
                        />
                      </motion.span>
                    </div>

                    <p className="mt-4 max-w-lg text-sm leading-7 text-white/55">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Statement */}
        <Reveal className="mt-16 flex flex-col gap-6 border-t border-white/15 pt-9 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <Check size={19} className="text-red-500" />
            <p className="text-sm font-medium text-white/70">
              Professional service. Dependable solutions. Lasting value.
            </p>
          </div>

          <a
            href="#contact"
            className="group flex w-fit items-center gap-4 text-xs font-bold uppercase tracking-[0.15em] text-white transition-colors hover:text-red-400"
          >
            Work With Us
            <span className="flex h-11 w-11 items-center justify-center border border-white/30 transition-all group-hover:border-red-500 group-hover:bg-red-600">
              <ArrowUpRight size={18} />
            </span>
          </a>
        </Reveal>

      </div>
    </section>
  );
}
