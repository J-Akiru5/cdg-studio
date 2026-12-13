import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import InquiryCta from "@/components/inquiry-cta";
import PageIntro from "@/components/page-intro";
import PrintingVisit from "@/components/printing-visit";
import RotatingSeal from "@/components/rotating-seal";
import { principles, stats } from "@/lib/content";

export const metadata: Metadata = {
  title: "The studio",
  description:
    "CAM Design Group is an Iloilo-based architecture, interior design and print practice founded in 2003.",
};

export default function StudioPage() {
  return (
    <>
      <PageIntro
        eyebrow="03 / The studio"
        title={
          <>
            <span className="mask">
              <span className="mask-inner">Made with care.</span>
            </span>{" "}
            <span className="mask">
              <span className="mask-inner">
                <em>Built on precision.</em>
              </span>
            </span>
          </>
        }
        lead="A studio profile for CAM Design Group — its people, philosophy, experience and approach."
        aside={
          <>
            <span className="micro text-muted">Est. 2003 / Iloilo</span>
            <p className="small mt-2">
              Principal architect: Charles Alain L. Matiling.
            </p>
            <p className="mt-3">
              <Link href="/about" className="text-link">
                Meet the principal
                <ArrowUpRight className="arrow h-3 w-3" />
              </Link>
            </p>
          </>
        }
      />

      <section className="section">
        <div className="shell">
          <div className="text-center">
            <p className="eyebrow-center micro text-accent">
              Our perspective
            </p>
            <h2 className="h2 mx-auto mt-6 max-w-4xl">
              <span data-scroll-mask className="mask">
                <span className="mask-inner">Design is in</span>
              </span>
              <span data-scroll-mask className="mask">
                <span className="mask-inner">
                  <em>the decisions.</em>
                </span>
              </span>
            </h2>

            <p className="lead mx-auto mt-6 max-w-2xl">
              From humble beginnings in 2003, CAM Design Group has provided
              architecture, planning and construction administration services
              across Iloilo and beyond.
            </p>
            <p className="small mx-auto mt-5 max-w-2xl">
              We practice architecture, planning and design following the
              principles of function, beauty, economy and consequence.
            </p>
            <p className="micro mt-6 text-muted">
              Principal architect · Charles Alain L. Matiling
            </p>
          </div>
        </div>

        <div
          className="relative mt-14 h-[50vh] min-h-[340px] w-full overflow-hidden"
          data-reveal
        >
          <div className="absolute inset-0" data-parallax>
            <Image
              src="/images/studio-living.jpg"
              alt="Warm living area with sea-facing glazing and soft daylight"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>

          <div className="image-glass-band">
            <span className="micro flex items-center gap-2">
              <span
                className="h-1.5 w-1.5 flex-none rounded-full bg-orange"
                aria-hidden="true"
              />
              FIG. 05 — INTERIOR / DAYLIGHT
            </span>

            <div className="glass-orb h-10 w-10 p-1.5 text-ink/70 md:h-12 md:w-12">
              <RotatingSeal id="studio" className="h-full w-full" />
            </div>
          </div>
        </div>

        <div className="shell">
          <div className="relative mt-16">
            <div
              aria-hidden="true"
              className="cut-37 pointer-events-none absolute -left-5 right-8 top-6 bottom-0 bg-orange"
            />
            <div className="stats-grid glass-panel relative z-10 grid grid-cols-3 divide-x divide-line p-2 md:p-3">
              {stats.map((stat) => (
                <div key={stat.label} className="px-4 py-7 md:px-8">
                  <span className="display block text-[clamp(2.8rem,4vw,4.5rem)] leading-none tracking-[-0.03em]">
                    {stat.value}
                  </span>
                  <span className="micro mt-4 block text-muted">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <p className="mono-note relative z-10 mt-4 text-center">
            Founded 2003 · 23 selected projects from the 2022 company profile.
            Team size not published.
          </p>
        </div>
      </section>

      <section className="section section-rule">
        <div className="shell">
          <div className="text-center">
            <p className="eyebrow-center micro text-accent">
              What guides the work
            </p>
            <h2 className="h2 mx-auto mt-6 max-w-3xl">
              <span data-scroll-mask className="mask">
                <span className="mask-inner">Principles, not</span>
              </span>
              <span data-scroll-mask className="mask">
                <span className="mask-inner">
                  <em>decoration.</em>
                </span>
              </span>
            </h2>
            <p className="lead mx-auto mt-6 max-w-xl">
              A working standard for the drawings, documents and conversations
              that leave the studio.
            </p>
          </div>

          <div className="mt-14 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((principle) => (
              <article
                key={principle.no}
                className="group border-t border-line py-7"
                data-reveal
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="micro text-muted">{principle.no}</span>
                  <span
                    className="h-px w-10 bg-line transition-all duration-500 group-hover:w-16 group-hover:bg-accent"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="h3 mt-8 text-[1.35rem] transition-colors duration-300 group-hover:text-accent">
                  {principle.title}
                </h3>
                <p className="small mt-3 max-w-[280px]">
                  {principle.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="dark-band on-dark">
        <div className="shell section text-center">
          <p className="eyebrow-center micro text-accent-soft">
            A studio note
          </p>
          <blockquote className="h2 mx-auto mt-7 max-w-5xl">
            &ldquo;We practice architecture, planning and design following the
            principles of function, beauty, economy and <em>consequence.</em>&rdquo;
          </blockquote>
          <p className="micro mt-8 text-muted-dark">
            CAM Design Group / Practice philosophy
          </p>
        </div>
      </section>

      <PrintingVisit />

      <InquiryCta
        eyebrow="05 / Start a conversation"
        heading={
          <>
            A studio built on
            <br />
            the <em>details.</em>
          </>
        }
        copy="If the work matters, the way it is presented matters too. Bring the next drawing, document or print job to the studio."
        caption="FIG. 06 — THE FIRST MARK"
      />
    </>
  );
}
