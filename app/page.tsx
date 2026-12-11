import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import ElevationDrawing from "@/components/elevation-drawing";
import HomeHero from "@/components/home-hero";
import InquiryCta from "@/components/inquiry-cta";
import Marquee from "@/components/marquee";
import WorkGlassLabel from "@/components/work-glass-label";
import { capabilities, projects } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <Marquee />

      <section className="section relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[12%] top-[16%] h-[560px] w-[560px] rounded-full bg-orange/30 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-[8%] bottom-[4%] h-[420px] w-[420px] rounded-full bg-accent/20 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="dot-field pointer-events-none absolute inset-x-0 top-0 h-[480px] opacity-50"
        />

        <div className="shell relative z-10">
          <div className="text-center">
            <p className="eyebrow-center micro text-accent">
              02 / Capabilities
            </p>
            <h2 className="h2 mx-auto mt-6 max-w-4xl">
              <span data-scroll-mask className="mask">
                <span className="mask-inner">Practical expertise.</span>
              </span>
              <span data-scroll-mask className="mask">
                <span className="mask-inner">
                  <em>Thoughtful execution.</em>
                </span>
              </span>
            </h2>
            <p
              className="lead mx-auto mt-6 max-w-2xl"
              data-reveal
            >
              A clear overview of the studio&rsquo;s core offerings. Categories
              are provisional and will be revised after the client discovery
              meeting.
            </p>
          </div>

          <div className="mt-14 grid gap-x-8 md:grid-cols-3">
            {capabilities.map((capability) => (
              <Link
                key={capability.no}
                href={capability.href}
                className="cap-card"
                data-reveal
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="micro text-muted">
                    {capability.no} / {capability.label}
                  </span>
                  <span className="cap-arrow grid h-9 w-9 flex-none place-items-center border border-line">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>

                <div>
                  <h3 className="cap-title h3 text-[1.35rem]">
                    {capability.title}
                  </h3>
                  <p className="small mt-3 max-w-[300px]">
                    {capability.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center gap-4 text-center">
            <Link href="/services" className="text-link">
              See all services
              <ArrowUpRight className="arrow h-3 w-3" />
            </Link>
            <span className="mono-note">Scope / to be confirmed</span>
          </div>
        </div>
      </section>

      <section className="dark-band on-dark relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[720px] w-[1100px] -translate-x-1/2 rounded-full bg-orange/25 blur-[150px]"
        />

        <div className="shell section relative z-10">
          <div className="text-center">
            <p className="eyebrow-center micro text-accent-soft">
              03 / The approach
            </p>
            <h2 className="h2 mx-auto mt-6 max-w-4xl">
              <span data-scroll-mask className="mask">
                <span className="mask-inner">Good work deserves</span>
              </span>
              <span data-scroll-mask className="mask">
                <span className="mask-inner">
                  to be <em>presented well.</em>
                </span>
              </span>
            </h2>
            <p className="lead mx-auto mt-6 max-w-xl">
              From technical accuracy to the finished sheet, every stage should
              feel considered. CDG&rsquo;s story and exact service promise will
              be shaped with the team.
            </p>

            <div className="mt-8 flex justify-center">
              <Link href="/studio" className="btn btn-outline">
                <span>Discover the studio</span>
                <ArrowUpRight className="arrow h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="glass-dark mx-auto mt-16 max-w-[1100px] p-5 md:p-9">
            <ElevationDrawing />
            <div className="mt-5 flex items-center justify-between gap-4 border-t border-paper/10 pt-3">
              <span className="micro text-paper/60">
                FIG. 02 — NORTH ELEVATION
              </span>
              <span className="micro text-paper/60">SCALE 1:100</span>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-orange/25 pt-6 text-center">
            <div>
              <span className="micro text-muted-dark">Method</span>
              <p className="mt-2 text-sm">Think first</p>
            </div>
            <div>
              <span className="micro text-muted-dark">Standard</span>
              <p className="mt-2 text-sm">Check twice</p>
            </div>
            <div>
              <span className="micro text-muted-dark">Output</span>
              <p className="mt-2 text-sm">Finish well</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="text-center">
            <p className="eyebrow-center micro text-accent">
              04 / Selected work
            </p>
            <h2 className="h2 mx-auto mt-6">
              Ideas, in <em>detail.</em>
            </h2>
            <p className="lead mx-auto mt-5 max-w-xl">
              A visual archive for form, documentation and print — a first look
              at the work behind the sheets.
            </p>
            <div className="mt-6">
              <Link href="/work" className="text-link">
                View all studies
                <ArrowUpRight className="arrow h-3 w-3" />
              </Link>
            </div>
          </div>

          <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-3">
            {projects.slice(0, 3).map((project) => (
              <Link
                key={project.slug}
                href="/work"
                className="work-card group"
                data-reveal
                data-cursor="view"
              >
                <div className="work-media relative aspect-[3/4]">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                  <span className="work-overlay" aria-hidden="true" />
                  <WorkGlassLabel project={project} />
                </div>
              </Link>
            ))}
          </div>

          <p className="mono-note mt-12 text-center">
            Visual placeholders — not confirmed CDG projects.
          </p>
        </div>
      </section>

      <InquiryCta />
    </>
  );
}
