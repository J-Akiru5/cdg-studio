import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";

export default function HomeHero() {
  return (
    <section data-hero className="shell">
      <div className="hero grid grid-cols-12 items-end gap-x-6 gap-y-12">
        <div className="col-span-12 lg:col-span-7">
          <p className="eyebrow-row micro text-accent" data-hero-fade>
            01 / A practice in making
          </p>

          <h1 className="h1 mt-7 md:mt-9">
            <span className="mask">
              <span className="mask-inner">From the first</span>
            </span>
            <span className="mask">
              <span className="mask-inner">line to the</span>
            </span>
            <span className="mask">
              <span className="mask-inner">
                <em>final print.</em>
              </span>
            </span>
          </h1>

          <p className="lead mt-7 md:mt-9" data-hero-fade>
            A considered approach to architectural work, technical
            documentation and print — shaped around the details that matter.
          </p>

          <div
            className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-5"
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

        <div className="col-span-12 lg:col-span-5 lg:col-start-8">
          <div className="relative isolate">
            <div className="hero-media relative aspect-[4/5]">
              <div data-hero-media className="absolute inset-0 overflow-hidden">
                <div
                  data-hero-img
                  className="absolute inset-0"
                  style={{ transform: "scale(1.16)" }}
                >
                  <Image
                    src="/images/hero.jpg"
                    alt="Curved white ceramic facade in soft daylight"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <span className="corner-tick tl" aria-hidden="true" />
              <span className="corner-tick tr" aria-hidden="true" />
              <span className="corner-tick bl" aria-hidden="true" />
              <span className="corner-tick br" aria-hidden="true" />
            </div>

            <div className="hero-frame -z-10" aria-hidden="true" />
          </div>

          <div
            className="mt-6 flex items-start justify-between gap-4"
            data-hero-fade
          >
            <span className="mono-note">FIG. 01 — FORM / MATERIAL / DETAIL</span>
            <span className="mono-note text-accent">CDG / 2026</span>
          </div>
        </div>
      </div>

      <div className="hero-foot mt-12 grid gap-4 md:mt-16 md:grid-cols-3 md:items-center">
        <span className="micro">A creative &amp; technical studio</span>
        <span className="small max-w-xs md:justify-self-center">
          An adaptable digital home for CDG. Final positioning, services and
          identity to be confirmed.
        </span>
        <span className="micro flex items-center gap-3 text-muted md:justify-self-end">
          <span className="h-px w-10 bg-accent" aria-hidden="true" />
          Scroll to explore
        </span>
      </div>
    </section>
  );
}
