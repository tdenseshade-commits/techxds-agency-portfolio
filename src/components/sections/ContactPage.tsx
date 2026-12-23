"use client";

import { useState } from "react";
import type { ServiceValue } from "@/lib/services";

type Audience = "B2B" | "B2C";

type ContactPageProps = {
  initialService: ServiceValue;
  initialAudience: Audience;
};

const EMAIL = "t.denseshade@gmail.com";

const SERVICE_OPTIONS: {
  value: ServiceValue;
  desktop: string;
  mobile: string;
}[] = [
  {
    value: "Web Development",
    desktop: "Web Development",
    mobile: "Web Dev",
  },
  {
    value: "Motion & Interaction Design",
    desktop: "Motion & Interaction",
    mobile: "Motion & GSAP",
  },
  {
    value: "Responsive Experiences",
    desktop: "Responsive Experiences",
    mobile: "Responsive",
  },
  {
    value: "Landing Pages",
    desktop: "Landing Pages",
    mobile: "Landing Pages",
  },
  {
    value: "Website Optimization",
    desktop: "Website Optimization",
    mobile: "Optimization",
  },
];

const fieldClass =
  "w-full rounded-base border border-[#5A3F47] bg-[#0D0D1B] px-4 py-3 font-['Instrument_Sans'] text-base text-[#E3E0F5] placeholder:text-[#908FA2] focus:border-[#FFB1C7] focus:outline-none focus:ring-1 focus:ring-[#FFB1C7]";

const fieldLabelClass =
  "font-['Source_Code_Pro'] text-xs font-medium tracking-[0.5px] text-[#C7C4D8]";

function CopyEmailButton() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      if (!navigator.clipboard) {
        return;
      }

      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copyEmail}
      className="inline-flex shrink-0 items-center gap-1.5 rounded-base border border-[#5A3F47] bg-[#292938] px-3 py-1.5 font-['Source_Code_Pro'] text-xs font-medium text-[#E3E0F5] transition-colors hover:border-[#FF5E2B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB1C7]"
    >
      <span
        className="material-symbols-outlined text-base"
        aria-hidden="true"
      >
        content_copy
      </span>
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}

function EmailCard() {
  return (
    <section
      aria-label="Direct email and meeting pricing"
      className="overflow-hidden rounded-2xl border border-[#5A3F47] bg-[#1A1A29]"
    >
      <div className="h-1 w-full bg-gradient-to-r from-[#9E38B6] via-[#E5197A] to-[#FFA718]" />

      <div className="flex flex-col gap-4 p-5 lg:gap-6 lg:p-6">
        <div className="flex flex-col gap-1.5 lg:gap-2">
          <span className="font-['Source_Code_Pro'] text-xs font-medium tracking-[0.75px] text-[#FFB1C7]">
            DIRECT EMAIL
          </span>

          <div className="flex items-center justify-between gap-2 rounded-xl border border-[#5A3F47] bg-[#0D0D1B] p-3 lg:gap-3 lg:p-3.5">
            <a
              href={`mailto:${EMAIL}`}
              className="truncate font-['Instrument_Sans'] text-sm font-semibold text-[#F4F4F9] transition-colors hover:text-[#FFA718]"
            >
              {EMAIL}
            </a>

            <CopyEmailButton />
          </div>
        </div>

        <div className="flex items-start gap-2.5 rounded-xl border border-[#5A3F47] bg-[#1E1E2D] p-3.5 lg:gap-3 lg:p-4">
          <span
            className="material-symbols-outlined mt-0.5 text-xl text-[#FFA718] lg:text-[22px]"
            aria-hidden="true"
          >
            handshake
          </span>

          <div className="flex flex-col gap-0.5 lg:gap-1">
            <h2 className="font-['Red_Hat_Text'] text-xl font-semibold leading-7 text-[#F4F4F9]">
              Meeting-First Pricing
            </h2>

            <p className="font-['Instrument_Sans'] text-sm leading-5 text-[#ABA9BD]">
              <span className="lg:hidden">
                Pricing is considered during our discovery meeting based on
                your scope.
              </span>
              <span className="hidden lg:inline">
                Every build is custom-scoped. Pricing is discussed and
                considered during the discovery meeting based on your
                design, motion, and technical requirements.
              </span>
            </p>
          </div>
        </div>

        <div className="hidden flex-col gap-3 border-t border-[#5A3F47] pt-4 lg:flex">
          <span className="font-['Source_Code_Pro'] text-xs font-medium tracking-[0.75px] text-[#908FA2]">
            HOW WE START
          </span>

          {[
            {
              number: "1",
              text: "Submit your project brief below or via email",
              color: "text-[#FFB1C7]",
            },
            {
              number: "2",
              text: "Schedule a discovery meeting to align on goals",
              color: "text-[#FFB59F]",
            },
            {
              number: "3",
              text: "Review tailored architecture, timeline & pricing",
              color: "text-[#FFA718]",
            },
          ].map((step) => (
            <div key={step.number} className="flex items-center gap-3">
              <span
                className={`flex size-6 shrink-0 items-center justify-center rounded-full border border-[#5A3F47] bg-[#292938] font-['Source_Code_Pro'] text-xs ${step.color}`}
              >
                {step.number}
              </span>

              <span className="font-['Instrument_Sans'] text-sm text-[#E3E0F5]">
                {step.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactPage({
  initialService,
  initialAudience,
}: ContactPageProps) {
  const [clientType, setClientType] = useState<Audience>(initialAudience);

  const [selectedServices, setSelectedServices] = useState<ServiceValue[]>([
    initialService,
  ]);

  const [submittedName, setSubmittedName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function toggleService(service: ServiceValue) {
    setSelectedServices((current) =>
      current.includes(service)
        ? current.filter((item) => item !== service)
        : [...current, service],
    );

    setSubmitted(false);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();

    setSubmittedName(name);
    setSubmitted(true);
  }

  const selectedServicesText = selectedServices.length
    ? selectedServices.join(", ")
    : "General Consultation";

  return (
    <section
      id="contact-form"
      className="bg-[#121220] px-5 py-8 text-[#E3E0F5] lg:px-6 lg:py-20"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 lg:gap-12">

        {/* Page introduction */}
        <div className="flex max-w-3xl flex-col gap-3 lg:gap-4">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#5A3F47] bg-[#292938] px-3 py-1 font-['Source_Code_Pro'] text-xs font-medium tracking-[0.75px] text-[#E3E0F5]">
            <span
              className="size-2 rounded-full bg-[#FF5E2B]"
              aria-hidden="true"
            />
            Client Consultation & Inquiry
          </span>

          <h1 className="font-['Red_Hat_Text'] text-[28px] leading-[34px] font-bold tracking-[-0.5px] text-[#F4F4F9] text-balance lg:text-[48px] lg:leading-[54px] lg:tracking-[-1px]">
            Tell us about your project.
          </h1>

          <p className="font-['Instrument_Sans'] text-base leading-6 text-[#ABA9BD] text-pretty lg:max-w-prose lg:text-lg lg:leading-7">
            <span className="lg:hidden">
              Pricing will be considered during our meeting once we review
              your scope and goals together.
            </span>
            <span className="hidden lg:inline">
              Share your goals, target audience, and the services you need.
              Pricing will be considered during our meeting once we review
              your scope together.
            </span>
          </p>
        </div>

        {/* Main responsive layout */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">

          {/* Contact information */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <EmailCard />
          </div>

          {/* Client inquiry form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-5 rounded-xl border border-[#5A3F47] bg-[#1A1A29] p-5 lg:gap-6 lg:rounded-2xl lg:p-8"
            >
              {/* Name and email */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="client-name" className={fieldLabelClass}>
                    Full Name
                  </label>

                  <input
                    id="client-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Alex Rivera"
                    className={fieldClass}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="client-email" className={fieldLabelClass}>
                    Email Address
                  </label>

                  <input
                    id="client-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="alex@company.com"
                    className={fieldClass}
                  />
                </div>
              </div>

              {/* Company and client type */}
              <div className="grid grid-cols-1 items-end gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="client-company" className={fieldLabelClass}>
                    Brand or Company
                  </label>

                  <input
                    id="client-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    placeholder="Optional"
                    className={fieldClass}
                  />
                </div>

                <fieldset className="flex flex-col gap-2">
                  <legend className={fieldLabelClass}>
                    Client Type
                  </legend>

                  <div className="grid grid-cols-2 gap-3">
                    {(["B2B", "B2C"] as const).map((type) => {
                      const active = clientType === type;

                      return (
                        <button
                          key={type}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            setClientType(type);
                            setSubmitted(false);
                          }}
                          className={`rounded-base border px-4 py-3 font-['Instrument_Sans'] text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB1C7] ${
                            active
                              ? "border-[#FF5E2B] bg-[#292938] text-[#F4F4F9]"
                              : "border-[#5A3F47] bg-[#0D0D1B] text-[#ABA9BD]"
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              </div>

              {/* Services */}
              <fieldset className="flex flex-col gap-2.5">
                <legend className={fieldLabelClass}>
                  <span className="hidden lg:inline">
                    Services Interested In
                  </span>
                  <span className="lg:hidden">
                    Services Needed
                  </span>
                </legend>

                <div className="flex flex-wrap gap-2">
                  {SERVICE_OPTIONS.map((service) => {
                    const checked = selectedServices.includes(service.value);

                    return (
                      <label
                        key={service.value}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#5A3F47] bg-[#1E1E2D] px-3 py-1.5 transition-colors hover:border-[#E5197A] lg:gap-2 lg:px-3.5 lg:py-2"
                      >
                        <input
                          type="checkbox"
                          name="services"
                          value={service.value}
                          checked={checked}
                          onChange={() => toggleService(service.value)}
                          className="rounded border-[#5A3F47] bg-[#0D0D1B] text-[#E5197A] focus:ring-[#FFB1C7]"
                        />

                        <span className="font-['Source_Code_Pro'] text-xs text-[#E3E0F5]">
                          <span className="lg:hidden">
                            {service.mobile}
                          </span>
                          <span className="hidden lg:inline">
                            {service.desktop}
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {/* Project details */}
              <div className="flex flex-col gap-2">
                <label htmlFor="project-notes" className={fieldLabelClass}>
                  <span className="hidden lg:inline">
                    Project Details & Goals
                  </span>
                  <span className="lg:hidden">
                    Project Details
                  </span>
                </label>

                <textarea
                  id="project-notes"
                  name="notes"
                  rows={3}
                  required
                  placeholder="Share your goals or timeline..."
                  className={`${fieldClass} resize-y`}
                />
              </div>

              {/* Submit area */}
              <div className="flex flex-col justify-between gap-4 border-t border-[#5A3F47] pt-4 sm:flex-row sm:items-center">
                <span className="font-['Instrument_Sans'] text-sm text-[#ABA9BD]">
                  Email inquiries: {EMAIL}
                </span>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-base bg-gradient-to-r from-[#E5197A] via-[#FF5E2B] to-[#FFA718] px-6 py-3 font-['Instrument_Sans'] text-sm font-semibold text-[#040410] transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB1C7] sm:w-auto"
                >
                  <span>Send Project Inquiry</span>
                  <span
                    className="material-symbols-outlined text-lg"
                    aria-hidden="true"
                  >
                    send
                  </span>
                </button>
              </div>

              {/* Local confirmation only; no email is sent */}
              {submitted && (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex items-start gap-2.5 rounded-xl border border-[#FFA718] bg-[#292938] p-3.5 lg:p-4"
                >
                  <span
                    className="material-symbols-outlined mt-0.5 text-lg text-[#FFA718]"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>

                  <div className="flex flex-col gap-1">
                    <span className="font-['Red_Hat_Text'] text-xl font-semibold text-[#F4F4F9]">
                      Inquiry Ready for Meeting
                    </span>

                    <p className="font-['Instrument_Sans'] text-sm text-[#C7C4D8]">
                      Thank you, {submittedName}. Your {clientType} brief
                      ({selectedServicesText}) is ready to review. Pricing
                      will be discussed during your meeting. No email has
                      been sent.
                    </p>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}