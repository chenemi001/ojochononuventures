
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  AccentLine,
  Reveal,
  Stagger,
  StaggerItem,
  ease,
} from "@/components/motion";
import { companyAddress, companyEmail, companyPhones } from "@/components/company";
import {
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.error || "Something went wrong. Please try again.");
      }

      form.reset();
      setStatus("sent");
    } catch (error) {
      setErrorMessage(
        error instanceof Error && error.message !== "Failed to fetch"
          ? error.message
          : "We couldn't reach the server. Please check your connection and try again."
      );
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#f5f5f3] py-24 md:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 lg:px-16">

        {/* Header */}
        <div className="mb-16 grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">
          <Stagger>
            <StaggerItem className="mb-7 flex items-center gap-4">
              <AccentLine className="h-[2px] w-12 bg-red-600" />
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-gray-500">
                Get In Touch
              </p>
            </StaggerItem>

            <StaggerItem
              as="h2"
              className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-[#101820] md:text-5xl lg:text-6xl"
            >
              Let&apos;s talk about
              <span className="text-gray-400"> your next project.</span>
            </StaggerItem>
          </Stagger>

          <Reveal
            as="p"
            delay={0.25}
            className="max-w-xl text-base leading-8 text-gray-600 lg:justify-self-end"
          >
            Have a question, business enquiry or project in mind?
            Get in touch with our team. We would be glad to hear from you.
          </Reveal>
        </div>

        {/* Contact Layout */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 1, ease }}
          className="grid overflow-hidden bg-white shadow-sm lg:grid-cols-[0.8fr_1.2fr]"
        >

          {/* Contact Information */}
          <div className="relative overflow-hidden bg-[#101820] p-8 text-white md:p-12 lg:p-14">

            <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full border border-white/10" />

            <p className="text-xs font-bold uppercase tracking-[0.25em] text-red-400">
              Contact Information
            </p>

            <h3 className="mt-6 max-w-sm text-3xl font-semibold leading-tight md:text-4xl">
              We&apos;re ready to hear from you.
            </h3>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/55">
              Reach out to discuss our services, request a quotation
              or explore a potential business partnership.
            </p>

            <Stagger delay={0.3} className="mt-12 space-y-9">

              <StaggerItem className="flex gap-5">
                <Phone className="mt-1 shrink-0 text-red-400" size={21} />
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-white/45">
                    Phone
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {companyPhones.map((phone) => (
                      <li key={phone.tel}>
                        <a
                          href={`tel:${phone.tel}`}
                          className="text-sm text-white transition-colors hover:text-red-400"
                        >
                          {phone.display}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>

              <StaggerItem className="flex gap-5">
                <Mail className="mt-1 shrink-0 text-red-400" size={21} />
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-white/45">
                    Email
                  </p>
                  <a
                    href={`mailto:${companyEmail}`}
                    className="mt-2 block break-all text-sm text-white transition-colors hover:text-red-400"
                  >
                    {companyEmail}
                  </a>
                </div>
              </StaggerItem>

              <StaggerItem className="flex gap-5">
                <MapPin className="mt-1 shrink-0 text-red-400" size={21} />
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-white/45">
                    Office Address
                  </p>
                  <a
                    href={companyAddress.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 block text-sm leading-7 text-white transition-colors hover:text-red-400"
                  >
                    {companyAddress.lines[0]}
                    <br />
                    {companyAddress.lines[1]}
                  </a>
                </div>
              </StaggerItem>

              <StaggerItem className="flex gap-5">
                <Clock className="mt-1 shrink-0 text-red-400" size={21} />
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-white/45">
                    Business Hours
                  </p>
                  <p className="mt-2 text-sm leading-7 text-white">
                    Monday – Friday
                    <br />
                    9:00 AM – 5:00 PM
                  </p>
                </div>
              </StaggerItem>

            </Stagger>

            <div className="mt-14 border-t border-white/15 pt-7">
              <p className="text-xs font-bold uppercase tracking-widest text-white/45">
                Ojochononu Ventures Limited
              </p>
              <p className="mt-2 text-sm text-white/65">
                Building relationships. Delivering solutions.
              </p>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="p-8 md:p-12 lg:p-14">

            <p className="text-xs font-bold uppercase tracking-[0.25em] text-red-600">
              Send Us an Enquiry
            </p>

            <h3 className="mt-5 text-3xl font-semibold text-[#101820]">
              Tell us what you need.
            </h3>

            <p className="mt-3 text-sm leading-7 text-gray-500">
              Complete the form below and our team can follow up with you.
            </p>

            {status === "sent" ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease }}
                role="status"
                className="mt-10 border border-green-200 bg-green-50 p-7"
              >
                <CheckCircle2 className="text-green-600" size={32} />
                <h4 className="mt-4 text-lg font-semibold text-[#101820]">
                  Thank you, your enquiry has been sent.
                </h4>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Our team has received your message and will get back to
                  you as soon as possible.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-5 text-xs font-bold uppercase tracking-[0.15em] text-red-600 transition-colors hover:text-red-700"
                >
                  Send another enquiry
                </button>
              </motion.div>
            ) : (
              <motion.form
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } } }}
                onSubmit={handleSubmit}
                className="relative mt-9 space-y-7"
              >

                {/* Honeypot field for spam bots – hidden from real visitors */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                  <label htmlFor="company_website">Leave this field empty</label>
                  <input
                    id="company_website"
                    name="company_website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <StaggerItem className="grid gap-7 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-3 block text-xs font-semibold text-gray-600">
                      Full Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your full name"
                      className="w-full border-b border-gray-300 bg-transparent py-3 text-sm text-[#101820] outline-none transition-colors placeholder:text-gray-400 focus:border-red-600"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-3 block text-xs font-semibold text-gray-600">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="w-full border-b border-gray-300 bg-transparent py-3 text-sm text-[#101820] outline-none transition-colors placeholder:text-gray-400 focus:border-red-600"
                    />
                  </div>
                </StaggerItem>

                <StaggerItem className="grid gap-7 sm:grid-cols-2">
                  <div>
                    <label htmlFor="phone" className="mb-3 block text-xs font-semibold text-gray-600">
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="+234"
                      className="w-full border-b border-gray-300 bg-transparent py-3 text-sm text-[#101820] outline-none transition-colors placeholder:text-gray-400 focus:border-red-600"
                    />
                  </div>

                  <div>
                    <label htmlFor="service" className="mb-3 block text-xs font-semibold text-gray-600">
                      Service Required *
                    </label>
                    <select
                      id="service"
                      name="service"
                      required
                      defaultValue=""
                      className="w-full border-b border-gray-300 bg-transparent py-3 text-sm text-[#101820] outline-none focus:border-red-600"
                    >
                      <option value="" disabled>
                        Select a service
                      </option>
                      <option>Building Construction</option>
                      <option>Building Materials & Scaffolding</option>
                      <option>Estate Management</option>
                      <option>Fumigation</option>
                      <option>Interior & Exterior Decoration</option>
                      <option>Farming</option>
                      <option>Import & Export</option>
                      <option>General Contracts & Supply</option>
                      <option>General Merchandise & Trading</option>
                      <option>Other Enquiry</option>
                    </select>
                  </div>
                </StaggerItem>

                <StaggerItem>
                  <label htmlFor="message" className="mb-3 block text-xs font-semibold text-gray-600">
                    Tell Us About Your Project *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Write your message here..."
                    className="w-full resize-none border-b border-gray-300 bg-transparent py-3 text-sm text-[#101820] outline-none transition-colors placeholder:text-gray-400 focus:border-red-600"
                  />
                </StaggerItem>

                {status === "error" && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-700"
                  >
                    <AlertCircle size={18} className="mt-0.5 shrink-0" />
                    {errorMessage}
                  </div>
                )}

                <StaggerItem>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="group flex w-full items-center justify-between bg-red-600 px-7 py-5 text-xs font-bold uppercase tracking-[0.15em] text-white transition-colors hover:bg-red-700 disabled:cursor-wait disabled:opacity-70 sm:w-fit sm:min-w-[240px]"
                >
                  {status === "sending" ? "Sending…" : "Submit Enquiry"}
                  {status === "sending" ? (
                    <Loader2 size={19} className="animate-spin" />
                  ) : (
                    <ArrowUpRight
                      size={19}
                      className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  )}
                </button>
                </StaggerItem>

              </motion.form>
            )}

          </div>
        </motion.div>
      </div>
    </section>
  );
}
