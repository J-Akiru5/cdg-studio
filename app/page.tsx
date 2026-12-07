import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import ElevationDrawing from "@/components/elevation-drawing";
import HomeHero from "@/components/home-hero";
import InquiryCta from "@/components/inquiry-cta";
import Marquee from "@/components/marquee";
import { capabilities, projects } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <Marquee />

      <section className="section">
        <div className="shell">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow-row micro text-accent">
                02 / Capabilities
              </p>
              <h2 className="h2 mt-6">
                <span data-scroll-mask className="mask">
                  <span className="mask-inner">Practical expertise.</span>
                </span>
                <span data-scroll-mask className="mask">
                  <span className="mask-inner">
                    <em>Thoughtful execution.</em>
                  </span>
                </span>
              </h2>
            </div>

            <p className="small lg:col-span-3 lg:col-start-10" data-reveal>
              A clear overview of the studio&rsquo;s core offerings. Categories
              are provisional and will be revised after the client discovery
              meeting.
            </p>
          </div>

          <div className="mt-12 grid gap-x-6 md:mt-16 md:grid-cols-3">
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
                  <p className="small mt-3 max-w-[270px]">
                    {capability.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <Link href="/services" className="text-link">
              See all services
              <ArrowUpRight className="arrow h-3 w-3" />
            </Link>
            <span className="mono-note">Scope / to be confirmed</span>
          </div>
        </div>
      </section>

      <section className="dark-band on-dark">
        <div className="shell section">
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow-row micro text-accent-soft">
                03 / The approach
              </p>
              <h2 className="h2 mt-6">
                <span data-scroll-mask className="mask">
                  <span className="mask-inner">Good work deserves</span>
                </span>
                <span data-scroll-mask className="mask">
                  <span className="mask-inner">
                    to be <em>presented well.</em>
                  </span>
                </span>
              </h2>
              <p className="lead mt-7">
                From technical accuracy to the finished sheet, every stage
                should feel considered. CDG&rsquo;s story and exact service
                promise will be shaped with the team.
              </p>

              <div className="mt-9">
                <Link href="/studio" className="btn btn-outline">
                  <span>Discover the studio</span>
                  <ArrowUpRight className="arrow h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="mt-12 grid grid-cols-3 gap-5 border-t border-line-dark pt-6">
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

            <div className="lg:col-span-6 lg:col-start-7">
              <ElevationDrawing />
              <div className="mt-5 flex items-start justify-between gap-4 border-t border-line-dark pt-3">
                <span className="micro text-muted-dark">
                  FIG. 02 — NORTH ELEVATION
                </span>
                <span className="micro text-muted-dark">SCALE 1:100</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow-row micro text-accent">
                04 / Selected work
              </p>
              <h2 className="h2 mt-6">
                Ideas, in <em>detail.</em>
              </h2>
            </div>

            <Link href="/work" className="text-link w-fit">
              View all studies
              <ArrowUpRight className="arrow h-3 w-3" />
            </Link>
          </div>

          <div className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-3">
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
                  <span className="work-open">
                    View study
                    <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>

                <div className="mt-4 flex items-start justify-between gap-4">
                  <span className="micro work-index text-muted">
                    STUDY {project.no} / {project.category.toUpperCase()}
                  </span>
                  <span className="micro text-muted">PLACEHOLDER</span>
                </div>
                <h3 className="h3 mt-2">{project.title}</h3>
              </Link>
            ))}
          </div>

          <p className="mono-note mt-10">
            Visual placeholders — not confirmed CDG projects.
          </p>
        </div>
      </section>

      <InquiryCta />
    </>
  );
}
