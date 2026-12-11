import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import LiveClock from "@/components/live-clock";
import Magnetic from "@/components/magnetic";
import { nav, services, studio } from "@/lib/content";

export default function SiteFooter() {
  return (
    <footer className="site-footer on-dark">
      <div className="paper-tear" aria-hidden="true">
        <svg viewBox="0 0 1440 26" preserveAspectRatio="none">
          <path
            d="M0 0H1440V8L1410 13L1380 9L1350 15L1320 10L1290 16L1260 8L1230 13L1200 9L1170 15L1140 10L1110 14L1080 8L1050 12L1020 9L990 16L960 10L930 13L900 8L870 14L840 9L810 15L780 10L750 13L720 8L690 14L660 9L630 15L600 10L570 13L540 8L510 14L480 9L450 15L420 10L390 13L360 8L330 14L300 9L270 15L240 10L210 13L180 8L150 14L120 9L90 15L60 10L30 13L0 9Z"
            fill="currentColor"
          />
        </svg>
      </div>

      <div className="shell">
        <div className="py-12 md:py-16">
          <div className="glass-dark relative overflow-hidden px-6 py-14 text-center md:px-16 md:py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange/30 blur-[100px]"
            />

            <div className="relative z-10" data-reveal>
              <p className="eyebrow-center micro text-accent-soft">
                Next step
              </p>
              <h2 className="h2 mx-auto mt-7 max-w-3xl">
                Let&rsquo;s make it <em>precise.</em>
              </h2>
              <p className="lead mx-auto mt-7 max-w-md">
                Have a drawing, a deadline, or an idea? Start with a simple
                hello.
              </p>

              <Magnetic strength={22} className="mt-10 inline-block">
                <Link href="/contact" className="circle-link group">
                  <span>
                    Start an
                    <br />
                    inquiry
                    <br />
                    <ArrowUpRight className="mx-auto mt-2 h-4 w-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </span>
                </Link>
              </Magnetic>
            </div>
          </div>
        </div>

        <div className="grid gap-12 py-16 md:grid-cols-12 md:py-20">
          <div className="md:col-span-4" data-reveal>
            <Link
              href="/"
              className="brand flex items-center gap-3"
              aria-label="CDG — home"
            >
              <span className="brand-mark" aria-hidden="true">
                C.
              </span>
              <span>
                <span className="brand-name block">CDG</span>
                <span className="brand-sub block text-muted-dark">
                  Architecture / Design / Print
                </span>
              </span>
            </Link>

            <p className="body-copy mt-7 max-w-xs">{studio.tagline}</p>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2">
              <span className="micro text-muted-dark">
                Iloilo, PH — <LiveClock />
              </span>
              <span className="micro text-muted-dark">PHT / GMT+8</span>
            </div>
          </div>

          <div className="md:col-span-2 md:col-start-6" data-reveal>
            <h3 className="micro text-muted-dark">Explore</h3>
            <div className="mt-5 flex flex-col gap-3">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="w-fit text-sm text-paper/80 transition-colors hover:text-paper"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/contact"
                className="w-fit text-sm text-paper/80 transition-colors hover:text-paper"
              >
                Contact
              </Link>
            </div>
          </div>

          <div className="md:col-span-2" data-reveal>
            <h3 className="micro text-muted-dark">Services</h3>
            <div className="mt-5 flex flex-col gap-3">
              {services.map((service) => (
                <Link
                  key={service.no}
                  href="/services"
                  className="w-fit text-sm text-paper/80 transition-colors hover:text-paper"
                >
                  {service.title}
                </Link>
              ))}
            </div>
          </div>

          <div className="md:col-span-3" data-reveal>
            <h3 className="micro text-muted-dark">Get in touch</h3>
            <div className="mt-5 flex flex-col gap-3">
              <span className="text-sm text-paper/80">{studio.email}</span>
              <span className="text-sm text-paper/80">{studio.location}</span>
              <Link
                href="/contact"
                className="text-link mt-3 w-fit border-line-dark text-paper"
              >
                Make an inquiry
                <ArrowUpRight className="arrow h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>

        <div className="overflow-hidden border-t border-line-dark pt-10">
          <div className="footer-wordmark select-none text-center" aria-hidden="true">
            CDG
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-line-dark py-6 sm:flex-row sm:items-center sm:justify-between">
          <span className="micro text-muted-dark">
            © 2026 CDG — Concept prototype
          </span>
          <span className="micro hidden text-muted-dark md:block">
            Designed with restraint / Built for clarity
          </span>
          <a
            href="#main"
            className="micro text-muted-dark transition-colors hover:text-paper"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
