import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import LiveClock from "@/components/live-clock";
import Magnetic from "@/components/magnetic";
import { nav, services, studio } from "@/lib/content";

export default function SiteFooter() {
  return (
    <footer className="site-footer on-dark">
      <div className="shell">
        <div className="py-12 md:py-16">
          <div className="grid md:grid-cols-12">
            <div className="glass-dark relative overflow-hidden px-6 py-14 text-center md:col-span-9 md:px-16 md:py-20">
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

            <div
              aria-hidden="true"
              className="cut-37 hidden bg-orange md:col-span-3 md:block"
            />
            <div aria-hidden="true" className="h-3 bg-orange md:hidden" />
          </div>
        </div>

        <div className="grid gap-12 py-16 md:grid-cols-12 md:py-20">
          <div className="md:col-span-4" data-reveal>
            <Link
              href="/"
              className="brand footer-brand"
              aria-label="CAM Design Group — home"
            >
              <span className="footer-brand-name block">
                CAM Design Group
              </span>
              <span className="footer-brand-sub block">
                Architecture / Interior Design / Consultancy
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
              <span className="break-all text-sm text-paper/80">
                {studio.email}
              </span>
              <span className="text-sm text-paper/80">{studio.location}</span>
              <Link
                href="/contact"
                className="footer-inquiry text-link mt-3 w-fit border-line-dark text-paper"
              >
                Make an inquiry
                <ArrowUpRight className="arrow h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>

        <div className="overflow-hidden border-t border-line-dark pt-10">
          <div className="footer-wordmark select-none" aria-hidden="true">
            <span className="footer-wordmark__c">C</span>
            <span className="footer-wordmark__bar" />
            <span className="footer-wordmark__letter">D</span>
            <span className="footer-wordmark__bar" />
            <span className="footer-wordmark__letter">G</span>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-line-dark py-6 sm:flex-row sm:items-center sm:justify-between">
          <span className="micro text-muted-dark">
            © 2026 CAM Design Group — Concept prototype
          </span>
          <span className="micro hidden text-muted-dark md:block">
            Designed with restraint / Built for clarity
          </span>
          <a
            href="#top"
            className="micro text-muted-dark transition-colors hover:text-paper"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
