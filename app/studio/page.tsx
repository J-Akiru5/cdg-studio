import type { Metadata } from "next";
import Image from "next/image";
import InquiryCta from "@/components/inquiry-cta";
import PageIntro from "@/components/page-intro";
import RotatingSeal from "@/components/rotating-seal";
import { principles, stats } from "@/lib/content";

export const metadata: Metadata = {
  title: "The studio",
  description:
    "A concept studio profile for CDG — people, philosophy and a working approach built on clarity, precision, consistency and craft.",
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
            </span>
            <span className="mask">
              <span className="mask-inner">
                <em>Built on precision.</em>
              </span>
            </span>
          </>
        }
        lead="A studio profile for CDG — its people, philosophy, experience and approach."
        aside={
          <>
            <span className="micro text-muted">Identity / in progress</span>
            <p className="small mt-2">
              Company history and credentials to be confirmed.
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
              The strongest work is often the result of careful thinking, clear
              communication and attention to detail.
            </p>
            <p className="small mx-auto mt-5 max-w-2xl">
              This space will introduce the people and principles behind CDG.
              Company history, founder profile, professional credentials,
              location and years of operation are intentionally left open for
              the discovery meeting.
            </p>
          </div>
        </div>

        <div
          className="relative mt-14 h-[50vh] min-h-[340px] w-full overflow-hidden"
          data-reveal
        >
          <div className="absolute inset-0" data-parallax>
            <Image
              src="/images/studio-wide.jpg"
              alt="Bright studio interior with a long table and pale pink chairs"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>

          <div
            className="absolute inset-0 bg-gradient-to-t from-ink/65 via-ink/5 to-transparent"
            aria-hidden="true"
          />

          <div className="shell absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 pb-5">
            <div className="glass-note flex flex-col gap-1.5">
              <span className="micro">FIG. 05 — STUDIO / DAYLIGHT</span>
              <span className="micro text-muted">PLACEHOLDER</span>
            </div>

            <div className="glass-orb h-24 w-24 p-2 text-ink/70 md:h-32 md:w-32 md:p-3">
              <RotatingSeal id="studio" className="h-full w-full" />
            </div>
          </div>
        </div>

        <div className="shell">
          <div className="relative mt-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-10 -top-10 h-56 rounded-full bg-orange/20 blur-[90px]"
            />
            <div className="glass-panel glass-warm grid grid-cols-3 divide-x divide-line p-2 md:p-3">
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

          <p className="mono-note mt-4 text-center">
            Figures withheld until confirmed by the studio.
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

      <section className="dark-band on-dark relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange/20 blur-[140px]"
        />

        <div className="shell section relative z-10 text-center">
          <p className="eyebrow-center micro text-accent-soft">
            A studio note
          </p>
          <blockquote className="h2 mx-auto mt-7 max-w-5xl">
            &ldquo;The strongest work is often the result of careful thinking,
            clear communication and attention to <em>detail.</em>&rdquo;
          </blockquote>
          <p className="micro mt-8 text-muted-dark">
            From the concept copy / to be expanded with the studio
          </p>
        </div>
      </section>

      <InquiryCta
        eyebrow="04 / Start a conversation"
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
