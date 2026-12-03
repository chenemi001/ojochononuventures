
import Link from "next/link";
import { ArrowUpRight, MoveUpRight } from "lucide-react";
import {
  AccentLine,
  ImageReveal,
  Reveal,
  Stagger,
  StaggerItem,
} from "@/components/motion";

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#f5f5f3] py-24 md:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 lg:px-16">

        {/* Section Introduction */}
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">

          <Stagger>
            <StaggerItem className="mb-7 flex items-center gap-4">
              <AccentLine className="h-[2px] w-12 bg-red-600" />
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-gray-500">
                About Ojochononu Ventures
              </span>
            </StaggerItem>

            <StaggerItem
              as="h2"
              className="max-w-3xl text-4xl font-semibold leading-[1.12] tracking-tight text-[#101820] md:text-5xl lg:text-[64px]"
            >
              We build more than structures.
              <span className="text-gray-400">
                {" "}We build lasting value.
              </span>
            </StaggerItem>
          </Stagger>

          <Reveal
            as="p"
            delay={0.25}
            className="max-w-xl text-base leading-8 text-gray-600 lg:justify-self-end"
          >
            Ojochononu Ventures Limited is a diversified company
            dedicated to delivering dependable solutions across
            construction, building materials, property management,
            general supply and other essential business sectors.
          </Reveal>
        </div>

        {/* Main About Layout */}
        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-stretch">

          {/* Image */}
          <ImageReveal
            parallax
            className="group relative min-h-[420px] overflow-hidden bg-[#101820] md:min-h-[580px]"
            image={
              <img
                src="/images/about-building.jpg"
                alt="Modern building representing construction and development"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
            }
          >
            <div className="absolute inset-0 bg-gradient-to-t from-[#07111c]/80 via-transparent to-transparent" />

            <Reveal delay={0.6} className="absolute bottom-0 left-0 p-8 md:p-12">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-white/70">
                Our Philosophy
              </span>

              <h3 className="mt-4 max-w-lg text-3xl font-semibold leading-tight text-white md:text-4xl">
                Excellence in every project. Integrity in every partnership.
              </h3>
            </Reveal>

            <div className="absolute right-7 top-7 flex h-14 w-14 items-center justify-center border border-white/50 text-white">
              <MoveUpRight size={24} />
            </div>
          </ImageReveal>

          {/* About Content */}
          <Stagger
            delay={0.15}
            className="flex flex-col justify-center lg:pl-8 xl:pl-14"
          >

            <StaggerItem
              as="span"
              className="text-xs font-bold uppercase tracking-[0.25em] text-red-600"
            >
              Who We Are
            </StaggerItem>

            <StaggerItem
              as="h3"
              className="mt-6 text-3xl font-semibold leading-tight tracking-tight text-[#101820] md:text-4xl"
            >
              A trusted partner for diverse business solutions.
            </StaggerItem>

            <StaggerItem as="p" className="mt-7 text-base leading-8 text-gray-600">
              We bring together a broad range of services to support
              our clients&apos; residential, commercial and operational
              needs. Our business covers building construction,
              building materials, scaffolding supply and hiring,
              estate management, fumigation and interior and exterior
              decoration.
            </StaggerItem>

            <StaggerItem as="p" className="mt-5 text-base leading-8 text-gray-600">
              Beyond these services, we are also involved in farming,
              import and export, general contracts, general supply,
              merchandise and trading. We approach our work with
              professionalism, attention to detail and a commitment
              to dependable service.
            </StaggerItem>

            {/* Company Values */}
            <StaggerItem className="mt-10 grid grid-cols-2 border-y border-gray-300">
              <div className="py-7 pr-5">
                <span className="text-xs font-bold uppercase tracking-widest text-red-600">
                  01
                </span>
                <h4 className="mt-3 text-lg font-semibold text-[#101820]">
                  Reliability
                </h4>
                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Dependable service and responsible delivery.
                </p>
              </div>

              <div className="border-l border-gray-300 py-7 pl-6">
                <span className="text-xs font-bold uppercase tracking-widest text-red-600">
                  02
                </span>
                <h4 className="mt-3 text-lg font-semibold text-[#101820]">
                  Excellence
                </h4>
                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Quality and care in every engagement.
                </p>
              </div>
            </StaggerItem>

            {/* CTA */}
            <StaggerItem>
              <Link
                href="#services"
                className="group mt-9 inline-flex w-fit items-center gap-5 text-xs font-bold uppercase tracking-[0.16em] text-[#101820] transition-colors hover:text-red-600"
              >
                Discover Our Services

                <span className="flex h-12 w-12 items-center justify-center border border-gray-400 transition-all duration-300 group-hover:border-red-600 group-hover:bg-red-600 group-hover:text-white">
                  <ArrowUpRight size={19} />
                </span>
              </Link>
            </StaggerItem>

          </Stagger>
        </div>
      </div>
    </section>
  );
}
