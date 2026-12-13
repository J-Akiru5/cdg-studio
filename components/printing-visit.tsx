import Link from "next/link";
import BrandLogo from "@/components/brand-logo";
import { ArrowUpRight } from "@/components/icons";
import PrintingBarcode from "@/components/printing-barcode";
import PrintingMap from "@/components/printing-map";
import { printingContact } from "@/lib/content";

export default function PrintingVisit() {
  return (
    <section className="section section-rule printing-contact">
      <div className="shell">
        <div className="printing-contact__grid">
          <div>
            <p className="micro text-accent">04 / Visit the studio</p>
            <h2 className="h2 mt-6">
              Come by the <em>studio.</em>
            </h2>
            <p className="lead mt-5 max-w-xl">
              The studio and print shop sit on the second floor of Maryville
              Building, along Delgado Street. Walk in with a file, a drawing or
              a question.
            </p>

            <address className="printing-address">
              {printingContact.address}
            </address>

            <dl className="printing-contact-list">
              <div>
                <dt className="micro text-muted">Email</dt>
                <dd>
                  <a href={`mailto:${printingContact.email}`}>
                    {printingContact.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="micro text-muted">Phone</dt>
                <dd>
                  {printingContact.phones.map((phone, index) => (
                    <span key={phone}>
                      <a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a>
                      {index < printingContact.phones.length - 1 ? " / " : ""}
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="micro text-muted">Facebook</dt>
                <dd>
                  <a
                    href={printingContact.facebook}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {printingContact.facebookLabel}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="micro text-muted">Hours</dt>
                <dd>{printingContact.hours}</dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={`mailto:${printingContact.email}`} className="btn">
                <span>Email the print shop</span>
                <ArrowUpRight className="arrow h-3.5 w-3.5" />
              </a>
              <Link href="/contact" className="btn btn-outline">
                <span>General inquiry</span>
                <ArrowUpRight className="arrow h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <PrintingMap />
        </div>

        <div className="printing-brand-strip">
          <BrandLogo
            variant="light"
            layout="monogram"
            className="printing-brand-lockup"
          />
          <div className="printing-brand-copy">
            <p className="printing-brand-name">CAM Design Group</p>
            <p className="micro text-muted">
              Architecture · Interior Design · Consultancy
            </p>
          </div>
          <PrintingBarcode className="printing-brand-barcode" />
          <p className="micro printing-brand-hours">{printingContact.hours}</p>
        </div>
      </div>
    </section>
  );
}
