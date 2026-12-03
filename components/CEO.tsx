import { Quote } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/motion";

export default function CEO() {
  return (
    <section
      id="leadership"
      className="border-t border-gray-200 bg-[#f5f5f3] py-12 md:py-14"
    >
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 lg:px-16">
        <Stagger className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center sm:flex-row sm:items-center sm:gap-8 sm:text-left">

          {/* CEO Portrait */}
          <StaggerItem className="shrink-0">
            <img
              src="/images/ceo.jpeg"
              alt="Engr. Fidelis Ojonugwa Audu, Chief Executive Officer"
              loading="lazy"
              className="h-20 w-20 rounded-full object-cover md:h-24 md:w-24"
            />
          </StaggerItem>

          {/* Vision Quote */}
          <StaggerItem>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-red-600">
              Our Vision
            </p>

            <blockquote className="relative mt-3">
              <Quote
                size={16}
                strokeWidth={1.5}
                className="mb-1 inline-block text-red-600"
                aria-hidden="true"
              />
              <p className="text-base italic leading-7 text-gray-600 md:text-[17px]">
                Meaningful growth comes from quality, integrity and dependable
                service, creating lasting value for our clients and the
                communities we serve.
              </p>
            </blockquote>

            <p className="mt-4 text-sm font-semibold text-[#101820]">
              Engr. Fidelis Ojonugwa Audu
              <span className="ml-2 text-xs font-medium uppercase tracking-[0.16em] text-gray-500">
                · CEO
              </span>
            </p>
          </StaggerItem>

        </Stagger>
      </div>
    </section>
  );
}
