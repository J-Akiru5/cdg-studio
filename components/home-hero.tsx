import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";

export default function HomeHero() {
  return (
    <section data-hero>
      <div className="hero-linear">
        <div className="shell hero-linear__inner">
          <div className="glass-chip mx-auto w-fit" data-hero-fade>
            <span
              className="h-1.5 w-1.5 flex-none rounded-full bg-orange"
              aria-hidden="true"
            />
            <span className="micro text-ink">
              01 / A practice in making
            </span>
          </div>

          <h1 className="h1-hero mx-auto mt-7 max-w-[2200px]">
            <span className="mask">
              <span className="mask-inner">From the first line</span>
            </span>
            <span className="mask">
              <span className="mask-inner">
                to the <em>final print.</em>
              </span>
            </span>
          </h1>

          <p className="lead mx-auto mt-7 max-w-2xl" data-hero-fade>
            A considered approach to architectural work, technical
            documentation and print — shaped around the details that matter.
          </p>

          <div
            className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-4"
            data-hero-fade
          >
            <Link href="/services" className="btn">
              <span>Explore what we do</span>
              <ArrowUpRight className="arrow h-3.5 w-3.5" />
            </Link>
            <Link href="/work" className="text-link">
              Selected work
              <ArrowUpRight className="arrow h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>

      <div className="hero-band" data-hero-media>
        <div
          data-hero-img
          className="absolute inset-0"
          style={{ transform: "scale(1.06)" }}
        >
          <Image
            src="/images/hero-wide.jpg"
            alt="Curved white ceramic facade in soft daylight"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_38%]"
          />
        </div>

        <div
          className="absolute inset-0 bg-gradient-to-b from-orange/20 via-transparent to-transparent mix-blend-soft-light"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent"
          aria-hidden="true"
        />

        <div className="absolute inset-x-4 bottom-4 z-10 md:inset-x-6 md:bottom-6">
          <div className="glass-panel flex flex-wrap items-center justify-between gap-3 px-4 py-3">
            <span className="micro flex items-center gap-2">
              <span
                className="h-1.5 w-1.5 flex-none rounded-full bg-orange"
                aria-hidden="true"
              />
              FIG. 01 — FORM / MATERIAL / DETAIL
            </span>
            <span className="micro text-muted">CDG / 2026</span>
          </div>
        </div>
      </div>

      <div className="border-b border-line">
        <div className="shell grid gap-4 py-5 md:grid-cols-3 md:items-center">
          <span className="micro">A creative &amp; technical studio</span>
          <span className="small max-w-xs md:justify-self-center md:text-center">
            An adaptable digital home for CDG. Final positioning, services and
            identity to be confirmed.
          </span>
          <span className="micro flex items-center gap-3 text-muted md:justify-self-end">
            <span className="h-px w-10 bg-accent" aria-hidden="true" />
            Scroll to explore
          </span>
        </div>
      </div>
    </section>
  );
}
