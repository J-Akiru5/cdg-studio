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
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <div className="lg:col-span-6" data-reveal>
              <div className="relative">
                <div
                  className="relative aspect-[4/3] overflow-hidden bg-paper-deep"
                  data-parallax
                >
                  <Image
                    src="/images/studio.jpg"
                    alt="Bright studio interior with a long table and pale pink chairs"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>

                <div className="absolute -bottom-10 -right-4 h-28 w-28 rounded-full border border-line bg-paper p-2 text-ink/70 shadow-[0_18px_40px_rgba(30,31,26,0.08)] md:-right-8 md:h-36 md:w-36 md:p-3">
                  <RotatingSeal id="portrait" className="h-full w-full" />
                </div>
              </div>

              <div className="mt-5 flex items-start justify-between gap-4 pr-24 md:pr-32">
                <span className="mono-note">FIG. 05 — STUDIO / DAYLIGHT</span>
                <span className="mono-note text-accent">PLACEHOLDER</span>
              </div>
            </div>

            <div className="lg:col-span-5 lg:col-start-8">
              <p className="eyebrow-row micro text-accent">
                Our perspective
              </p>
              <h2 className="h2 mt-6">
                <span data-scroll-mask className="mask">
                  <span className="mask-inner">Design is in</span>
                </span>
                <span data-scroll-mask className="mask">
                  <span className="mask-inner">
                    <em>the decisions.</em>
                  </span>
                </span>
              </h2>

              <p className="lead mt-6">
                The strongest work is often the result of careful thinking,
                clear communication and attention to detail.
              </p>
              <p className="small mt-5 max-w-md">
                This space will introduce the people and principles behind CDG.
                Company history, founder profile, professional credentials,
                location and years of operation are intentionally left open for
                the discovery meeting.
              </p>

              <div className="mt-10 grid grid-cols-3 divide-x divide-line border-y border-line">
                {stats.map((stat) => (
                  <div key={stat.label} className="py-6 pl-4 first:pl-0">
                    <span className="display block text-[2.8rem] leading-none tracking-[-0.03em]">
                      {stat.value}
                    </span>
                    <span className="micro mt-3 block text-muted">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mono-note mt-4">
                Figures withheld until confirmed by the studio.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-rule">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
              <p className="eyebrow-row micro text-accent">
                What guides the work
              </p>
              <h2 className="h2 mt-6">
                <span data-scroll-mask className="mask">
                  <span className="mask-inner">Principles, not</span>
                </span>
                <span data-scroll-mask className="mask">
                  <span className="mask-inner">
                    <em>decoration.</em>
                  </span>
                </span>
              </h2>
              <p className="lead mt-6 max-w-xs">
                A working standard for the drawings, documents and
                conversations that leave the studio.
              </p>
            </div>

            <div className="grid gap-x-8 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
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
        </div>
      </section>

      <section className="dark-band on-dark">
        <div className="shell section">
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="eyebrow-row micro text-accent-soft">
                A studio note
              </p>
              <blockquote className="h2 mt-7 max-w-4xl">
                &ldquo;The strongest work is often the result of careful
                thinking, clear communication and attention to{" "}
                <em>detail.</em>&rdquo;
              </blockquote>
              <p className="micro mt-8 text-muted-dark">
                From the concept copy / to be expanded with the studio
              </p>
            </div>

            <div className="lg:col-span-3 lg:col-start-10">
              <div className="mx-auto aspect-square w-full max-w-[230px] text-paper/80">
                <RotatingSeal id="band" className="h-full w-full" />
              </div>
            </div>
          </div>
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
