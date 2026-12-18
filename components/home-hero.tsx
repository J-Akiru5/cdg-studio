import Link from "next/link";
import { ArrowUpRight, Facebook } from "@/components/icons";
import LandingRenderMosaic from "@/components/landing-render-mosaic";

export default function HomeHero() {
  return (
    <section data-hero className="landing-hero">
      <div className="landing-grid">
        <LandingRenderMosaic />

        <div className="landing-panel" data-hero-panel>
          <div className="landing-wedge">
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

              <div
                className="mt-7 flex flex-wrap items-center gap-3"
                data-hero-fade
              >
                <Link href="/services" className="btn">
                  <span>Explore what we do</span>
                  <ArrowUpRight className="arrow h-3.5 w-3.5" />
                </Link>

                <a
                  href="https://www.facebook.com/profile.php?id=61594420465531"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-social"
                  aria-label="Explore Orange Media on Facebook"
                >
                  <Facebook className="h-3.5 w-3.5" />
                  <span>Explore Orange Media</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
