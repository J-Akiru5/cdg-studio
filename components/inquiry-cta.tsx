import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";

type InquiryCtaProps = {
  image?: string;
  alt?: string;
  caption?: string;
  eyebrow?: string;
  heading?: React.ReactNode;
  copy?: string;
};

export default function InquiryCta({
  image = "/images/cta-wide.jpg",
  alt = "Hand writing on a printed document at a desk",
  caption = "FIG. 05 — PAPER / INK / DETAIL",
  eyebrow = "05 / Start a conversation",
  heading = (
    <>
      Have a drawing, a deadline,
      <br />
      or <em>an idea?</em>
    </>
  ),
  copy = "Tell us a little about what you’re working on. We’ll take it from there.",
}: InquiryCtaProps) {
  return (
    <section className="section-rule">
      <div className="shell section text-center">
        <p className="eyebrow-center micro text-accent">{eyebrow}</p>
        <h2 className="h2 mx-auto mt-6 max-w-4xl">{heading}</h2>
        <p className="lead mx-auto mt-6 max-w-xl">{copy}</p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
          <Link href="/contact" className="btn">
            <span>Make an inquiry</span>
            <ArrowUpRight className="arrow h-3.5 w-3.5" />
          </Link>
          <span className="mono-note max-w-[200px] text-left">
            No obligation. Reply details to be confirmed.
          </span>
        </div>
      </div>

      <div
        className="relative h-[46vh] min-h-[320px] w-full overflow-hidden"
        data-reveal
      >
        <div className="absolute inset-0" data-parallax>
          <Image
            src={image}
            alt={alt}
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>

        <div
          className="absolute inset-0 bg-gradient-to-b from-orange/15 via-transparent to-transparent mix-blend-soft-light"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent"
          aria-hidden="true"
        />

        <div className="absolute inset-x-4 bottom-4 z-10 md:inset-x-6 md:bottom-6">
          <div className="glass-panel flex flex-wrap items-center justify-between gap-3 px-4 py-3">
            <span className="micro flex items-center gap-2">
              <span
                className="h-1.5 w-1.5 flex-none rounded-full bg-orange"
                aria-hidden="true"
              />
              {caption}
            </span>
            <span className="micro text-muted">PLACEHOLDER</span>
          </div>
        </div>
      </div>
    </section>
  );
}
