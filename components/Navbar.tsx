
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

const navigation = [
  {
    label: "Our Company",
    href: "#about",
    description: "Get to know Ojochononu Ventures.",
    links: [
      { label: "Who We Are", href: "#about" },
      { label: "Leadership", href: "#leadership" },
      { label: "Why Choose Us", href: "#why-us" },
    ],
  },
  {
    label: "Our Services",
    href: "#services",
    description: "Discover our range of professional services.",
    links: [
      { label: "Building Construction", href: "#services" },
      { label: "Building Materials & Scaffolding", href: "#services" },
      { label: "Estate Management", href: "#services" },
      { label: "Fumigation", href: "#services" },
      { label: "Interior & Exterior Decoration", href: "#services" },
      { label: "Farming & General Supply", href: "#services" },
    ],
  },
  {
    label: "Our Projects",
    href: "#projects",
    description: "Explore our work and areas of expertise.",
    links: [
      { label: "Featured Projects", href: "#projects" },
      { label: "Project Gallery", href: "#projects" },
    ],
  },
];

const simpleLinks = [
  { label: "News & Insights", href: "#news" },
  { label: "Careers", href: "#careers" },
  { label: "Contact Us", href: "#contact" },
];

export default function Navbar() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenus = () => {
    setActiveMenu(null);
    setMobileOpen(false);
  };

  return (
    <header
      className="absolute inset-x-0 top-0 z-50"
      onMouseLeave={() => setActiveMenu(null)}
    >
      {/* Main Navigation */}
      <div className="border-b border-white/15 bg-[#101820]/30 backdrop-blur-[3px]">
        <nav className="mx-auto flex h-[88px] max-w-[1600px] items-center justify-between px-6 md:px-10 xl:px-16">

          {/* Logo */}
          <Link
            href="#home"
            onClick={closeMenus}
            className="relative z-10 flex shrink-0 items-center"
            aria-label="Ojochononu Ventures home"
          >
            <img
              src="/images/logo.png"
              alt="Ojochononu Ventures Ltd."
              className="h-[54px] w-auto max-w-[190px] object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden h-full items-center gap-7 lg:flex xl:gap-9">
            {navigation.map((item) => (
              <button
                key={item.label}
                type="button"
                onMouseEnter={() => setActiveMenu(item.label)}
                onClick={() =>
                  setActiveMenu(
                    activeMenu === item.label ? null : item.label
                  )
                }
                aria-expanded={activeMenu === item.label}
                className={`flex h-full items-center gap-2 border-b-2 text-[13px] font-semibold tracking-wide transition-colors duration-200 ${
                  activeMenu === item.label
                    ? "border-red-500 text-white"
                    : "border-transparent text-white/90 hover:text-white"
                }`}
              >
                {item.label}
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${
                    activeMenu === item.label ? "rotate-180" : ""
                  }`}
                />
              </button>
            ))}

            {simpleLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onMouseEnter={() => setActiveMenu(null)}
                className="flex h-full items-center border-b-2 border-transparent text-[13px] font-semibold tracking-wide text-white/90 transition-colors duration-200 hover:border-red-500 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <Link
            href="#contact"
            onMouseEnter={() => setActiveMenu(null)}
            className="hidden shrink-0 items-center gap-3 border border-white bg-transparent px-5 py-4 text-[12px] font-bold uppercase tracking-wider text-white transition-all duration-300 hover:bg-white hover:text-[#101820] lg:flex"
          >
            Request a Quote
            <ArrowUpRight size={17} />
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(!mobileOpen);
              setActiveMenu(null);
            }}
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
            className="text-white lg:hidden"
          >
            {mobileOpen ? <X size={29} /> : <Menu size={29} />}
          </button>
        </nav>
      </div>

      {/* Desktop Mega Menu */}
      {activeMenu && (
        <div
          className="absolute left-0 top-full hidden w-full border-b border-white/10 bg-[#101820] shadow-2xl lg:block"
          onMouseEnter={() => setActiveMenu(activeMenu)}
        >
          {navigation
            .filter((item) => item.label === activeMenu)
            .map((item) => (
              <div
                key={item.label}
                className="mx-auto grid max-w-[1600px] grid-cols-[0.8fr_1.2fr] gap-16 px-16 py-12"
              >
                <div className="max-w-md">
                  <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-red-500">
                    Ojochononu Ventures Ltd.
                  </p>
                  <h2 className="mb-4 text-3xl font-semibold text-white">
                    {item.label}
                  </h2>
                  <p className="text-sm leading-7 text-white/60">
                    {item.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-x-12 gap-y-5">
                  {item.links.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      onClick={closeMenus}
                      className="group flex items-center justify-between border-b border-white/10 pb-4 text-sm font-medium text-white/80 transition-colors hover:text-red-500"
                    >
                      {link.label}
                      <ArrowUpRight
                        size={16}
                        className="text-white/40 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-red-500"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            ))}
        </div>
      )}

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="max-h-[calc(100vh-88px)] overflow-y-auto border-t border-white/10 bg-[#101820] px-6 py-7 lg:hidden">
          <div className="flex flex-col">
            {navigation.map((item) => (
              <div key={item.label} className="border-b border-white/10">
                <button
                  type="button"
                  onClick={() =>
                    setActiveMenu(
                      activeMenu === item.label ? null : item.label
                    )
                  }
                  className="flex w-full items-center justify-between py-5 text-left text-sm font-semibold text-white"
                >
                  {item.label}
                  <ChevronDown
                    size={17}
                    className={`transition-transform ${
                      activeMenu === item.label ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {activeMenu === item.label && (
                  <div className="flex flex-col gap-4 pb-5 pl-4">
                    {item.links.map((link) => (
                      <Link
                        key={link.label}
                        href={link.href}
                        onClick={closeMenus}
                        className="text-sm text-white/60 transition-colors hover:text-red-500"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {simpleLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={closeMenus}
                className="border-b border-white/10 py-5 text-sm font-semibold text-white"
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="#contact"
              onClick={closeMenus}
              className="mt-7 flex items-center justify-between border border-white bg-transparent px-5 py-4 text-xs font-bold uppercase tracking-wider text-white transition-all duration-300 hover:bg-white hover:text-[#101820]"
            >
              Request a Quote
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
