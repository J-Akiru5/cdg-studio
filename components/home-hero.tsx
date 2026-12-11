import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import LandingRenderMosaic from "@/components/landing-render-mosaic";

export default function HomeHero() {
  return (
    <section data-hero className="landing-hero">
      <LandingRenderMosaic />

      <div className="landing-panel" data-hero-panel>
        <div className="landing-panel__paper">
          <div className="landing-copy">
            <p className="micro text-accent" data-hero-fade>
              01 / A practice in making
            </p>

            <h1 className="landing-h1 mt-5">
              <span className="mask">
                <span className="mask-inner">From the first line</span>
              </span>{" "}
              <span className="mask">
                <span className="mask-inner">
                  to the <em>final print.</em>
                </span>
              </span>
            </h1>

            <p className="landing-line" data-hero-fade>
              Architecture, documentation and print — Iloilo, Philippines.
            </p>

            <div className="mt-7" data-hero-fade>
              <Link href="/services" className="btn">
                <span>Explore what we do</span>
                <ArrowUpRight className="arrow h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
