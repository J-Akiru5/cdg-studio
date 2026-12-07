import type { Metadata } from "next";
import InquiryCta from "@/components/inquiry-cta";
import PageIntro from "@/components/page-intro";
import ServicesAccordion from "@/components/services-accordion";
import { processSteps, specifications } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Architectural design, technical documentation, large-format printing and document services — a concept overview from CDG.",
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        eyebrow="01 / What we do"
        title={
          <>
            <span className="mask">
              <span className="mask-inner">Services with</span>
            </span>
            <span className="mask">
              <span className="mask-inner">
                <em>purpose.</em>
              </span>
            </span>
          </>
        }
        lead="A working overview of possible service categories. Final scope, specifications, formats and turnaround details are subject to confirmation."
        aside={
          <>
            <span className="micro text-muted">Core offering / 04</span>
            <p className="small mt-2">
              Design and documentation through to print and finishing.
            </p>
          </>
        }
      />

      <section className="section-tight">
        <div className="shell">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="micro text-muted">Selected capabilities</span>
            <span className="micro text-muted">
              Concept scope / to be confirmed
            </span>
          </div>

          <ServicesAccordion />
        </div>
      </section>

      <section className="section section-rule">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eyebrow-row micro text-accent">
                02 / How it moves
              </p>
              <h2 className="h2 mt-6">
                <span data-scroll-mask className="mask">
                  <span className="mask-inner">A clear path from</span>
                </span>
                <span data-scroll-mask className="mask">
                  <span className="mask-inner">
                    brief to <em>print.</em>
                  </span>
                </span>
              </h2>
              <p className="lead mt-6">
                A working method, not a promise: understand the ask, develop
                the work, check it carefully, then finish it well.
              </p>
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              <div className="process-track">
                <div className="process-line hidden md:block" />
                <div
                  className="process-line-fill hidden md:block"
                  data-process-line
                />

                <div className="grid gap-8 md:grid-cols-4 md:gap-5">
                  {processSteps.map((step) => (
                    <div
                      key={step.no}
                      className="relative border-t border-line pt-6 md:border-0 md:pt-8"
                      data-reveal
                    >
                      <span className="absolute -top-[4px] left-0 hidden h-[9px] w-[9px] rounded-full border border-accent bg-paper md:block" />
                      <span className="micro text-accent">{step.no}</span>
                      <h3 className="h3 mt-4">{step.title}</h3>
                      <p className="small mt-2">{step.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-rule">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow-row micro text-accent">
                03 / A note on specifications
              </p>
              <h2 className="h2 mt-6">
                <span data-scroll-mask className="mask">
                  <span className="mask-inner">Details make</span>
                </span>
                <span data-scroll-mask className="mask">
                  <span className="mask-inner">
                    <em>the difference.</em>
                  </span>
                </span>
              </h2>
              <p className="lead mt-6">
                Paper sizes, file formats, pricing, turnaround times and
                delivery options will be added once confirmed by the team.
              </p>
            </div>

            <div className="lg:col-span-6 lg:col-start-7" data-reveal>
              <div className="border-t border-line">
                {specifications.map((row) => (
                  <div key={row.label} className="spec-row">
                    <span className="micro text-muted">{row.label}</span>
                    <span className="text-sm text-ink">{row.value}</span>
                  </div>
                ))}
              </div>
              <p className="mono-note mt-5 max-w-md">
                Indicative only — confirm with the studio before relying on any
                specification, format or turnaround.
              </p>
            </div>
          </div>
        </div>
      </section>

      <InquiryCta
        eyebrow="04 / Start a conversation"
        heading={
          <>
            Need a set, a sheet,
            <br />
            or a <em>second pair of eyes?</em>
          </>
        }
        copy="Share the drawing, the quantity or the deadline. The studio can confirm the right service from there."
        caption="FIG. 03 — PAPER / INK / DETAIL"
      />
    </>
  );
}
