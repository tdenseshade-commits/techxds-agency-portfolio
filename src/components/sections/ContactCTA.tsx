"use client";

import { useState } from "react";

const services = [
  {
    value: "Web Development (Custom / React)",
    desktop: "Web Development (Custom / React)",
    mobile: "Web Development",
  },
  {
    value: "Motion & Interaction Design (GSAP)",
    desktop: "Motion & Interaction Design (GSAP)",
    mobile: "Motion & Interaction Design",
  },
  {
    value: "Responsive Experiences",
    desktop: "Responsive Experiences",
    mobile: "Responsive Experiences",
  },
  {
    value: "High-Impact Landing Page",
    desktop: "High-Impact Landing Page",
    mobile: "Landing Pages",
  },
  {
    value: "Website Optimization & QA",
    desktop: "Website Optimization & QA",
    mobile: "Website Optimization",
  },
];

const labelClass =
  "font-['Source_Code_Pro'] text-xs font-medium tracking-[0.5px] text-[#C7C4D8]";

const selectClass =
  "w-full rounded-lg border border-[#5A3F47] bg-[#0D0D1B] px-4 py-2.5 font-['Instrument_Sans'] text-base text-[#E3E0F5] outline-none transition-colors focus:border-[#FFB1C7]";

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-[18px] w-[18px]"
    >
      <path
        d="M5 12h14m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ConsultationButton({
  onClick,
}: {
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#E5197A] via-[#FF5E2B] to-[#FFA718] px-6 py-3 font-['Instrument_Sans'] text-sm font-semibold text-[#040410] transition-transform duration-150 hover:scale-[1.01] active:scale-[0.99]"
    >
      <span>Request Consultation</span>
      <ArrowIcon />
    </button>
  );
}

export function ContactCTA() {
  const [selectedService, setSelectedService] = useState(
    services[0].value
  );

  const [selectedAudience, setSelectedAudience] =
    useState<"B2B" | "B2C">("B2B");

  const [desktopFeedback, setDesktopFeedback] = useState("");
  const [mobileFeedback, setMobileFeedback] = useState("");

  const selectedServiceDetails = services.find(
    (service) => service.value === selectedService
  );

  function handleDesktopRequest() {
    setDesktopFeedback(
      `Brief prepared for ${selectedAudience}: ${selectedService}.`
    );
  }

  function handleMobileRequest() {
    setMobileFeedback(
      `Brief prepared: ${
        selectedServiceDetails?.mobile ?? selectedService
      }.`
    );
  }

  return (
    <section
      id="start-project"
      className="border-t-0 bg-[#121220] px-5 py-12 lg:border-t lg:border-[#5A3F47] lg:bg-[#0D0D1B] lg:px-6 lg:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="overflow-hidden rounded-3xl border border-[#5A3F47] bg-[#1A1A29]">

          {/* TOP SPECTRUM ACCENT */}
          <div className="h-1 w-full bg-gradient-to-r from-[#E5197A] via-[#FF5E2B] to-[#FFA718]" />

          {/* ================================================
              MOBILE LAYOUT
          ================================================ */}

          <div className="flex flex-col gap-5 p-6 lg:hidden">

            {/* HEADER */}
            <div className="flex flex-col gap-2">
              <span className="font-['Source_Code_Pro'] text-xs font-medium tracking-[0.5px] text-[#FFA718] uppercase">
                START A CONVERSATION
              </span>

              <h2 className="text-balance font-['Red_Hat_Text'] text-2xl font-semibold leading-[30px] tracking-[-0.25px] text-[#F4F4F9]">
                Ready to bring your brand to life?
              </h2>
            </div>

            {/* SERVICE SELECTOR */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="m-service-select"
                className={labelClass}
              >
                Primary Service
              </label>

              <select
                id="m-service-select"
                value={selectedService}
                onChange={(event) => {
                  setSelectedService(event.target.value);
                  setMobileFeedback("");
                }}
                className="w-full rounded-lg border border-[#5A3F47] bg-[#0D0D1B] px-3.5 py-2.5 font-['Instrument_Sans'] text-base text-[#E3E0F5] outline-none transition-colors focus:border-[#FFB1C7]"
              >
                {services.map((service) => (
                  <option
                    key={service.value}
                    value={service.value}
                  >
                    {service.mobile}
                  </option>
                ))}
              </select>
            </div>

            {/* MOBILE CTA */}
            <ConsultationButton
              onClick={handleMobileRequest}
            />

            {/* MOBILE FEEDBACK */}
            <p
              aria-live="polite"
              hidden={!mobileFeedback}
              className="text-center font-['Instrument_Sans'] text-sm text-[#FFA718]"
            >
              {mobileFeedback}
            </p>
          </div>

          {/* ================================================
              DESKTOP LAYOUT
          ================================================ */}

          <div className="hidden grid-cols-12 items-center gap-10 p-8 lg:grid lg:p-12">

            {/* LEFT COLUMN */}
            <div className="col-span-7 flex flex-col gap-4">

              <span className="font-['Source_Code_Pro'] text-xs font-medium tracking-[0.5px] text-[#FFA718] uppercase">
                START A CONVERSATION
              </span>

              <h2 className="text-balance font-['Red_Hat_Text'] text-[48px] font-bold leading-[54px] tracking-[-1px] text-[#F4F4F9]">
                Ready to craft a website where every detail matters?
              </h2>

              <p className="max-w-prose text-pretty font-['Instrument_Sans'] text-lg leading-7 text-[#ABA9BD]">
                Select your focus area and audience to outline a
                tailored engagement with TechX DenseShade.
              </p>
            </div>

            {/* RIGHT COLUMN */}
            <div className="col-span-5 flex flex-col gap-5 rounded-2xl border border-[#5A3F47] bg-[#1E1E2D] p-6">

              {/* PRIMARY SERVICE */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="service-select"
                  className={labelClass}
                >
                  Primary Service
                </label>

                <select
                  id="service-select"
                  value={selectedService}
                  onChange={(event) => {
                    setSelectedService(event.target.value);
                    setDesktopFeedback("");
                  }}
                  className={selectClass}
                >
                  {services.map((service) => (
                    <option
                      key={service.value}
                      value={service.value}
                    >
                      {service.desktop}
                    </option>
                  ))}
                </select>
              </div>

              {/* AUDIENCE FOCUS */}
              <div className="flex flex-col gap-2">
                <span className={labelClass}>
                  Audience Focus
                </span>

                <div className="grid grid-cols-2 gap-3">
                  {(["B2B", "B2C"] as const).map((audience) => {
                    const active =
                      selectedAudience === audience;

                    return (
                      <button
                        key={audience}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setSelectedAudience(audience);
                          setDesktopFeedback("");
                        }}
                        className={`rounded-lg border px-4 py-2.5 font-['Instrument_Sans'] text-sm font-semibold transition-colors duration-150 ${
                          active
                            ? "border-[#FF5E2B] bg-[#292938] text-[#F4F4F9]"
                            : "border-[#5A3F47] bg-[#0D0D1B] text-[#ABA9BD]"
                        }`}
                      >
                        {audience}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* DESKTOP CTA */}
              <ConsultationButton
                onClick={handleDesktopRequest}
              />

              {/* DESKTOP FEEDBACK */}
              <p
                aria-live="polite"
                hidden={!desktopFeedback}
                className="text-center font-['Instrument_Sans'] text-sm text-[#FFA718]"
              >
                {desktopFeedback}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}