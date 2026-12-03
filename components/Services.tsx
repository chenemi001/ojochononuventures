
"use client";

import ScrollLink from "@/components/ScrollLink";
import { ArrowUpRight } from "lucide-react";
import {
  AccentLine,
  ImageReveal,
  Reveal,
  Stagger,
  StaggerItem,
} from "@/components/motion";


const services = [
  {
    number: "01",
    title: "Building Construction",
    description:
      "Construction solutions focused on quality, functionality and lasting value.",
    image: "/images/construction-workerrs.jpg",
    category: "Construction",
  },
  {
    number: "02",
    title: "Building Materials & Scaffolding",
    description:
      "Supply and hiring of essential building materials and scaffolding equipment.",
    image: "/images/scaffolding.jpg",
    category: "Materials & Equipment",
  },
  {
    number: "03",
    title: "Estate Management",
    description:
      "Property management solutions designed to support and maintain valuable assets.",
    image: "/images/estate-management.png",
    category: "Property",
  },
  {
    number: "04",
    title: "Fumigation Services",
    description:
      "Fumigation and pest-control services for residential and commercial spaces.",
    image: "/images/fumigation.png",
    category: "Environmental Services",
  },
  {
    number: "05",
    title: "Interior & Exterior Decoration",
    description:
      "Thoughtful interior and exterior finishing to enhance spaces and buildings.",
    image: "/images/interior.png",
    category: "Design & Finishing",
  },
  {
    number: "06",
    title: "Farming & Agriculture",
    description:
      "Agricultural activities supporting production and sustainable business growth.",
    image: "/images/farming.png",
    category: "Agriculture",
  },
  {
    number: "07",
    title: "Import & Export",
    description:
      "Import and export operations connecting products, suppliers and markets.",
    image: "/images/import-export.png",
    category: "Trade",
  },
  {
    number: "08",
    title: "General Contracts & Supply",
    description:
      "General contracting and supply services tailored to different client needs.",
    image: "/images/building-materials.png",
    category: "Procurement",
  },
  {
    number: "09",
    title: "General Merchandise & Trading",
    description:
      "Merchandise and trading activities across a range of business needs.",
    image: "/images/merchandise.png",
    category: "Commerce",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="bg-[#101820] py-24 text-white md:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 lg:px-16">

        {/* Section Header */}
        <div className="mb-16 grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">
          <Stagger>
            <StaggerItem className="mb-7 flex items-center gap-4">
              <AccentLine className="h-[2px] w-12 bg-red-500" />
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-white/60">
                What We Do
              </span>
            </StaggerItem>

            <StaggerItem
              as="h2"
              className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight md:text-5xl lg:text-6xl"
            >
              Comprehensive solutions.
              <span className="text-white/45">
                {" "}One trusted partner.
              </span>
            </StaggerItem>
          </Stagger>

          <Reveal
            as="p"
            delay={0.25}
            className="max-w-xl text-base leading-8 text-white/60 lg:justify-self-end"
          >
            From construction and property management to agriculture,
            trading and general supply, we bring together diverse
            services to meet our clients&apos; evolving needs.
          </Reveal>
        </div>

        {/* Services Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <ImageReveal
              key={service.number}
              delay={(index % 3) * 0.12}
              className="group relative min-h-[390px] overflow-hidden bg-[#1b2731]"
              image={
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              }
            >
              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#07111c] via-[#07111c]/35 to-[#07111c]/10 transition-colors duration-500 group-hover:from-[#07111c]/95" />

              {/* Number */}
              <div className="absolute left-7 top-7">
                <span className="text-sm font-semibold tracking-widest text-white/70">
                  / {service.number}
                </span>
              </div>

              {/* Arrow */}
              <div className="absolute right-7 top-7 flex h-11 w-11 items-center justify-center border border-white/40 text-white transition-all duration-300 group-hover:border-red-500 group-hover:bg-red-600">
                <ArrowUpRight size={19} />
              </div>

              {/* Service Content */}
              <Reveal
                delay={0.35 + (index % 3) * 0.12}
                className="absolute bottom-0 left-0 right-0 p-7 md:p-8"
              >
                <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-red-400">
                  {service.category}
                </p>

                <h3 className="max-w-sm text-2xl font-semibold leading-tight text-white md:text-[26px]">
                  {service.title}
                </h3>

                <p className="mt-4 max-w-sm text-sm leading-7 text-white/65">
                  {service.description}
                </p>

                <div className="mt-5 h-[2px] w-10 bg-red-500 transition-all duration-500 group-hover:w-20" />
              </Reveal>
            </ImageReveal>
          ))}
        </div>

        {/* Bottom Statement */}
        <Reveal className="mt-16 flex flex-col justify-between gap-7 border-t border-white/15 pt-9 md:flex-row md:items-center">
          <p className="max-w-xl text-lg leading-8 text-white/65">
            Whatever the scale of your requirements, we are ready to
            discuss how our services can support your next project.
          </p>

          <ScrollLink
            href="#contact"
            className="group flex w-fit items-center gap-5 bg-red-600 px-7 py-5 text-xs font-bold uppercase tracking-[0.15em] transition-colors hover:bg-red-700"
          >
            Discuss Your Project
            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </ScrollLink>
        </Reveal>

      </div>
    </section>
  );
}
