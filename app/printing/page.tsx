import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import PrintingBarcode from "@/components/printing-barcode";
import PrintingPriceList from "@/components/printing-price-list";
import PrintingPrinter from "@/components/printing-printer";
import { printingPrices } from "@/lib/content";

export const metadata: Metadata = {
  title: "Printing services",
  description:
    "A3 and 20 × 30 printing rates, paper options and print-shop details from CDG Printing Services in Iloilo City.",
};

export default function PrintingPage() {
  return (
    <>
      <section
        data-page-intro
        className="printing-hero shell border-b border-line pb-10 pt-[clamp(50px,6.5vw,100px)] text-center md:pb-12"
      >
        <p className="eyebrow-center micro text-accent" data-intro-fade>
          05 / Printing services
        </p>

        <h1 className="printing-hero__title mx-auto mt-7 max-w-[1500px]">
          <span className="mask">
            <span className="mask-inner">Print</span>
          </span>{" "}
          <span className="mask">
            <span className="mask-inner">
              <em>and more.</em>
            </span>
          </span>
        </h1>

        <p className="printing-hero__lead mx-auto mt-7 max-w-2xl" data-intro-fade>
          Per-page rates for drawings, documents and presentation sheets. A3
          and 20 × 30, with plain, vellum and tracing-paper options listed
          clearly.
        </p>

        <div className="printing-hero__meta mt-8" data-intro-fade>
          <span className="printing-stamp">A3</span>
          <span className="printing-stamp">20 × 30</span>
          <span className="micro text-muted">Walk-in · 9AM–5PM</span>
        </div>

        <div
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
          data-intro-fade
        >
          <a href="#prices" className="btn">
            <span>View the price list</span>
            <ArrowUpRight className="arrow h-3.5 w-3.5" />
          </a>
          <Link href="/contact" className="btn btn-outline">
            <span>Ask about a print run</span>
            <ArrowUpRight className="arrow h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-10 h-px w-full bg-line" data-intro-rule />
      </section>

      <section className="printing-masthead" aria-labelledby="printing-title">
        <div className="shell printing-masthead__inner">
          <div className="printing-masthead__copy">
            <p className="micro printing-masthead__kicker">
              CDG printing services / rate card
            </p>
            <p className="printing-masthead__word" aria-hidden="true">
              Price
            </p>
            <h2 id="printing-title" className="printing-masthead__line">
              Print <em>and more.</em>
            </h2>
            <div className="printing-masthead__stamps">
              <span className="printing-stamp printing-stamp--solid">A3</span>
              <span className="printing-stamp printing-stamp--solid">
                20 × 30
              </span>
            </div>
          </div>

          <div className="printing-masthead__art">
            <PrintingPrinter />
            <PrintingBarcode className="printing-masthead__barcode" />
          </div>
        </div>
      </section>

      <section id="prices" className="section printing-prices">
        <div className="shell">
          <div className="printing-section-head">
            <p className="eyebrow-center micro text-accent">01 / Price list</p>
            <h2 className="h2 mx-auto mt-6 max-w-3xl">
              Clear rates. <em>No guesswork.</em>
            </h2>
            <p className="lead mx-auto mt-6 max-w-xl">
              The same rates for walk-in and project work. Choose a size, then
              confirm the paper option and file setup with the print shop.
            </p>
          </div>

          <div className="printing-price-grid mt-14">
            {printingPrices.map((list) => (
              <PrintingPriceList key={list.id} list={list} />
            ))}
          </div>

          <p className="mono-note mx-auto mt-8 max-w-2xl text-center">
            Rates and options as listed. Confirm current pricing, paper stock
            and turnaround before production.
          </p>
        </div>
      </section>

      <section className="section-tight">
        <div className="shell text-center">
          <Link href="/studio" className="text-link">
            Visit the studio for directions
            <ArrowUpRight className="arrow h-3 w-3" />
          </Link>
        </div>
      </section>
    </>
  );
}
