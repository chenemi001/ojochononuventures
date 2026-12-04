
import Link from "next/link";
import { ArrowUpRight, ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { companyAddress, companyEmail, companyPhones } from "@/components/company";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

// lucide-react 1.x no longer ships brand icons, so these are inline SVGs
// that accept the same `size` prop.
// Cached so the page can still be prerendered with cacheComponents enabled.
async function CurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

type IconProps = { size?: number };

function Facebook({ size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function Instagram({ size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function Linkedin({ size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function Twitter({ size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
  );
}

const services = [
  "Building Construction",
  "Building Materials & Scaffolding",
  "Estate Management",
  "Fumigation",
  "Interior & Exterior Decoration",
  "Farming & Agriculture",
  "Import & Export",
  "General Contracts & Supply",
];

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Leadership", href: "#leadership" },
  { label: "Our Services", href: "#services" },
  { label: "Our Projects", href: "#projects" },
  { label: "Why Choose Us", href: "#why-us" },
  { label: "Contact Us", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#09121b] text-white">

      {/* Main Footer */}
      <div className="mx-auto max-w-[1600px] px-6 pb-16 pt-20 md:px-10 md:pt-24 lg:px-16">

        <Stagger
          stagger={0.15}
          className="grid gap-14 border-b border-white/15 pb-16 lg:grid-cols-[1.3fr_0.7fr_1fr_1fr]"
        >

          {/* Company Identity */}
          <StaggerItem>
            <Link href="#home" className="inline-flex items-center">
              <img
                src="/images/logo-gold.png"
                alt="Ojochonu Ventures Limited"
                className="h-14 w-auto max-w-[210px] object-contain"
              />
            </Link>

            <p className="mt-7 max-w-sm text-sm leading-8 text-white/55">
              Delivering dependable solutions across construction,
              property management, building materials, general supply
              and diverse business sectors.
            </p>

            <div className="mt-8 flex items-center gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center border border-white/20 text-white/70 transition-all hover:border-red-500 hover:bg-red-600 hover:text-white"
              >
                <Facebook size={17} />
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center border border-white/20 text-white/70 transition-all hover:border-red-500 hover:bg-red-600 hover:text-white"
              >
                <Instagram size={17} />
              </a>

              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center border border-white/20 text-white/70 transition-all hover:border-red-500 hover:bg-red-600 hover:text-white"
              >
                <Linkedin size={17} />
              </a>

              <a
                href="#"
                aria-label="Twitter"
                className="flex h-10 w-10 items-center justify-center border border-white/20 text-white/70 transition-all hover:border-red-500 hover:bg-red-600 hover:text-white"
              >
                <Twitter size={17} />
              </a>
            </div>
          </StaggerItem>

          {/* Quick Links */}
          <StaggerItem>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
              Quick Links
            </h3>

            <ul className="mt-8 space-y-5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-white/55 transition-colors hover:text-red-400"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </StaggerItem>

          {/* Services */}
          <StaggerItem>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
              Our Services
            </h3>

            <ul className="mt-8 space-y-5">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    href="#services"
                    className="text-sm text-white/55 transition-colors hover:text-red-400"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </StaggerItem>

          {/* Contact */}
          <StaggerItem>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
              Get In Touch
            </h3>

            <p className="mt-8 text-sm leading-7 text-white/55">
              Have a project, business enquiry or partnership opportunity?
              We&apos;d be glad to hear from you.
            </p>

            <ul className="mt-6 space-y-3">
              {companyPhones.map((phone) => (
                <li key={phone.tel}>
                  <a
                    href={`tel:${phone.tel}`}
                    className="inline-flex items-center gap-3 text-sm text-white/70 transition-colors hover:text-red-400"
                  >
                    <Phone size={15} className="text-red-500" />
                    {phone.display}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${companyEmail}`}
                  className="inline-flex items-center gap-3 break-all text-sm text-white/70 transition-colors hover:text-red-400"
                >
                  <Mail size={15} className="shrink-0 text-red-500" />
                  {companyEmail}
                </a>
              </li>
              <li>
                <a
                  href={companyAddress.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-3 text-sm leading-6 text-white/70 transition-colors hover:text-red-400"
                >
                  <MapPin size={15} className="mt-1 shrink-0 text-red-500" />
                  <span>
                    {companyAddress.lines[0]}
                    <br />
                    {companyAddress.lines[1]}
                  </span>
                </a>
              </li>
            </ul>

            <Link
              href="#contact"
              className="group mt-7 inline-flex items-center gap-4 border-b border-red-500 pb-3 text-xs font-bold uppercase tracking-[0.15em] text-white transition-colors hover:text-red-400"
            >
              Contact Our Team
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </StaggerItem>
        </Stagger>

        {/* Footer Bottom */}
        <Reveal delay={0.3} className="flex flex-col justify-between gap-6 pt-8 md:flex-row md:items-center">

          <p className="text-xs text-white/45">
            © <CurrentYear /> Ojochonu Ventures Limited.
            All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="#contact"
              className="text-xs text-white/45 transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>

            <Link
              href="#contact"
              className="text-xs text-white/45 transition-colors hover:text-white"
            >
              Terms & Conditions
            </Link>

            <a
              href="#home"
              aria-label="Back to top"
              className="flex h-11 w-11 items-center justify-center border border-white/20 transition-all hover:border-red-500 hover:bg-red-600"
            >
              <ArrowUp size={18} />
            </a>
          </div>

        </Reveal>
      </div>
    </footer>
  );
}
