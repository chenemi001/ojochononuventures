
"use client";

import ScrollLink from "@/components/ScrollLink";
import {
  AccentLine,
  ImageReveal,
  Reveal,
  Stagger,
  StaggerItem,
} from "@/components/motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "Building Construction",
    category: "Construction & Development",
    image: "/images/construction-site.jpg",
    size: "large",
  },
  {
    number: "02",
    title: "Residential Developments",
    category: "Property & Estate Management",
    image: "/images/residential-development.jpg",
    size: "small",
  },
  {
    number: "03",
    title: "Interior Design & Finishing",
    category: "Interior & Exterior Decoration",
    image: "/images/interior-living-room.jpg",
    size: "small",
  },
  {
    number: "04",
    title: "Building Materials & Equipment",
    category: "Supply & Scaffolding",
    image: "/images/scaffolding-building.jpg",
    size: "large",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#f5f5f3] py-24 md:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 lg:px-16">

        {/* Section Header */}
        <div className="mb-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Stagger>
            <StaggerItem className="mb-7 flex items-center gap-4">
              <AccentLine className="h-[2px] w-12 bg-red-600" />
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-gray-500">
                Our Work
              </p>
            </StaggerItem>

            <StaggerItem
              as="h2"
              className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-[#101820] md:text-5xl lg:text-6xl"
            >
              Creating spaces.
              <span className="text-gray-400">
                {" "}Delivering possibilities.
              </span>
            </StaggerItem>
          </Stagger>

          <Reveal as="p" delay={0.25} className="max-w-md text-base leading-8 text-gray-600">
            Explore the areas of work and expertise that define our
            commitment to quality, practical solutions and lasting value.
          </Reveal>
        </div>

        {/* Project Gallery */}
        <div className="grid gap-6 md:grid-cols-2">

          {projects.map((project, index) => (
            <ImageReveal
              key={project.number}
              parallax
              delay={(index % 2) * 0.15}
              className={`group relative overflow-hidden bg-[#101820] ${
                project.size === "large"
                  ? "min-h-[440px] md:min-h-[560px]"
                  : "min-h-[440px] md:min-h-[560px]"
              }`}
              image={
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              }
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#07111c]/90 via-[#07111c]/20 to-transparent transition-opacity duration-500 group-hover:from-[#07111c]/95" />

              {/* Project Number */}
              <div className="absolute left-8 top-8">
                <span className="text-xs font-bold tracking-[0.2em] text-white/75">
                  PROJECT / {project.number}
                </span>
              </div>

              {/* Arrow */}
              <div className="absolute right-8 top-8 flex h-12 w-12 items-center justify-center border border-white/50 text-white transition-all duration-300 group-hover:border-red-600 group-hover:bg-red-600">
                <ArrowUpRight size={20} />
              </div>

              {/* Project Details */}
              <Reveal
                delay={0.45 + (index % 2) * 0.15}
                className="absolute bottom-0 left-0 right-0 p-8 md:p-10"
              >
                <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-red-400">
                  {project.category}
                </p>

                <h3 className="max-w-lg text-2xl font-semibold leading-tight text-white md:text-3xl">
                  {project.title}
                </h3>

                <div className="mt-6 h-[2px] w-12 bg-red-500 transition-all duration-500 group-hover:w-24" />
              </Reveal>
            </ImageReveal>
          ))}

        </div>

        {/* Bottom CTA */}
        <Reveal className="mt-16 flex flex-col justify-between gap-6 border-t border-gray-300 pt-9 md:flex-row md:items-center">
          <p className="max-w-xl text-base leading-7 text-gray-600">
            Have a project in mind? Let&apos;s discuss how we can support
            your next development or business requirement.
          </p>

          <ScrollLink
            href="#contact"
            className="group flex w-fit items-center gap-4 bg-[#101820] px-7 py-5 text-xs font-bold uppercase tracking-[0.15em] text-white transition-colors hover:bg-red-600"
          >
            Start a Conversation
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
