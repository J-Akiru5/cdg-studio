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
  image = "/images/contact.jpg",
  alt = "Hand writing on a printed document at a desk",
  caption = "FIG. 05 — THE FIRST MARK",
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
    <section className="section section-rule">
      <div className="shell">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6" data-reveal>
            <p className="eyebrow-row micro text-accent">{eyebrow}</p>
            <h2 className="h2 mt-6">{heading}</h2>
            <p className="lead mt-6">{copy}</p>

            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link href="/contact" className="btn">
                <span>Make an inquiry</span>
                <ArrowUpRight className="arrow h-3.5 w-3.5" />
              </Link>
              <span className="mono-note max-w-[190px]">
                No obligation. Reply details to be confirmed.
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8" data-reveal>
            <div className="relative aspect-[5/4] overflow-hidden" data-parallax>
              <Image
                src={image}
                alt={alt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="mt-3 flex items-start justify-between gap-4">
              <span className="mono-note">{caption}</span>
              <span className="mono-note text-accent">PLACEHOLDER</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
