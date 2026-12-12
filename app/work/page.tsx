import type { Metadata } from "next";
import Image from "next/image";
import InquiryCta from "@/components/inquiry-cta";
import PageIntro from "@/components/page-intro";
import WorkGallery from "@/components/work-gallery";
import { projects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Selected work",
  description:
    "Selected architecture and interior work from the CAM Design Group archive.",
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
            </span>{" "}
            <span className="mask">
              <span className="mask-inner">
                <em>detail.</em>
              </span>
            </span>
          </>
        }
        lead="A selected archive of architecture and interior work from CAM Design Group."
        aside={
          <>
            <span className="micro text-muted">
              Projects / {String(projects.length).padStart(2, "0")}
            </span>
            <p className="small mt-2">
              Selected work from the company archive.
            </p>
          </>
        }
      />

      <section className="section-tight">
        <div className="shell">
          <WorkGallery />

          <p className="mono-note mx-auto mt-12 max-w-2xl text-center">
            Selected images from the CAM Design Group archive. Project details
            and current availability on request.
          </p>
        </div>
      </section>

      <section
        className="relative h-[58vh] min-h-[360px] overflow-hidden md:h-[72vh]"
        data-reveal
      >
        <div className="absolute inset-0" data-parallax>
          <Image
            src="/images/aerial.jpg"
            alt="Aerial view of a curved-roof cruise terminal and waterfront"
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
            FIG. 04 — SITE / AERIAL
          </span>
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
