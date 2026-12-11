import type { Metadata } from "next";
import Image from "next/image";
import InquiryCta from "@/components/inquiry-cta";
import PageIntro from "@/components/page-intro";
import WorkGallery from "@/components/work-gallery";

export const metadata: Metadata = {
  title: "Selected work",
  description:
    "A visual archive for completed projects, drawing samples, print work and studio process — a concept placeholder from CDG.",
};

export default function WorkPage() {
  return (
    <>
      <PageIntro
        eyebrow="02 / Selected work"
        title={
          <>
            <span className="mask">
              <span className="mask-inner">Ideas, in</span>
            </span>
            <span className="mask">
              <span className="mask-inner">
                <em>detail.</em>
              </span>
            </span>
          </>
        }
        lead="A visual archive for completed projects, drawing samples, print work and studio process."
        aside={
          <>
            <span className="micro text-muted">Studies / 06</span>
            <p className="small mt-2">
              Visual placeholders for approved project material.
            </p>
          </>
        }
      />

      <section className="section-tight">
        <div className="shell">
          <WorkGallery />

          <p className="mono-note mx-auto mt-12 max-w-2xl text-center">
            Portfolio images and captions are visual placeholders, not confirmed
            CDG projects. Replace with approved client work before launch.
          </p>
        </div>
      </section>

      <section
        className="relative h-[58vh] min-h-[360px] overflow-hidden md:h-[72vh]"
        data-reveal
      >
        <div className="absolute inset-0" data-parallax>
          <Image
            src="/images/work-07.jpg"
            alt="Construction site with steel reinforcement in progress"
            fill
            sizes="100vw"
            className="object-cover muted-photo"
          />
        </div>
        <div
          className="absolute inset-0 bg-gradient-to-b from-orange/15 via-transparent to-transparent mix-blend-soft-light"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent"
          aria-hidden="true"
        />

        <div className="absolute inset-x-4 bottom-4 z-10 md:inset-x-6 md:bottom-6">
          <div className="glass-panel flex flex-wrap items-center justify-between gap-3 px-4 py-3">
            <span className="micro flex items-center gap-2">
              <span
                className="h-1.5 w-1.5 flex-none rounded-full bg-orange"
                aria-hidden="true"
              />
              FIG. 04 — PROCESS / SITE
            </span>
            <span className="micro text-muted">PLACEHOLDER IMAGE</span>
          </div>
        </div>
      </section>

      <InquiryCta
        eyebrow="03 / Start a conversation"
        heading={
          <>
            Have a project worth
            <br />
            presenting <em>properly?</em>
          </>
        }
        copy="Share the scope and the stage you’re at. The studio can shape the right drawing, document or print package."
        caption="FIG. 05 — PAPER / INK / DETAIL"
      />
    </>
  );
}
