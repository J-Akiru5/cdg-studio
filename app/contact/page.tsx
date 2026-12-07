import type { Metadata } from "next";
import ContactForm from "@/components/contact-form";
import PageIntro from "@/components/page-intro";
import { contactDetails } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start an inquiry with CDG. Share a drawing, a deadline or an idea — the concept inquiry experience.",
};

const beforeYouWrite = [
  "A short description of the project",
  "Any drawing, reference or file",
  "The format and quantity, if printing",
  "Your preferred deadline",
];

export default function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="04 / Contact"
        title={
          <>
            <span className="mask">
              <span className="mask-inner">Let&rsquo;s talk about</span>
            </span>
            <span className="mask">
              <span className="mask-inner">
                <em>your project.</em>
              </span>
            </span>
          </>
        }
        lead="Share a few details and the team can follow up with you. This prototype form demonstrates the intended inquiry experience."
        aside={
          <>
            <span className="micro text-muted">Inquiries / open</span>
            <p className="small mt-2">
              Official contact details will be added after confirmation.
            </p>
          </>
        }
      />

      <section className="section-tight">
        <div className="shell">
          <div className="grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow-row micro text-accent">Get in touch</p>
              <h2 className="h2 mt-6">
                <span data-scroll-mask className="mask">
                  <span className="mask-inner">Start with a</span>
                </span>
                <span data-scroll-mask className="mask">
                  <span className="mask-inner">
                    <em>simple hello.</em>
                  </span>
                </span>
              </h2>

              <p className="lead mt-6">
                Tell us a little about what you&rsquo;re working on. A drawing,
                a deadline or an idea is enough to begin.
              </p>

              <dl className="mt-10 border-t border-line">
                {contactDetails.map((detail) => (
                  <div
                    key={detail.label}
                    className="grid grid-cols-[92px_1fr] gap-4 border-b border-line py-4"
                    data-reveal
                  >
                    <dt className="micro pt-0.5 text-muted">
                      {detail.label}
                    </dt>
                    <dd>
                      <span className="block text-sm">{detail.value}</span>
                      <span className="mono-note mt-1 block">
                        {detail.note}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-10" data-reveal>
                <p className="micro text-muted">Before you write</p>
                <ul className="mt-4 border-t border-line">
                  {beforeYouWrite.map((item, index) => (
                    <li
                      key={item}
                      className="flex gap-4 border-b border-line py-3 text-sm"
                    >
                      <span className="micro pt-0.5 text-accent">
                        0{index + 1}
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mono-note mt-8 max-w-sm">
                Official email, business hours and a confirmed studio address
                will replace the placeholders above.
              </p>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <section className="section section-rule">
        <div className="shell">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5" data-reveal>
              <p className="eyebrow-row micro text-accent">
                A note on the prototype
              </p>
              <h2 className="h2 mt-6 text-[clamp(2rem,3.2vw,2.9rem)]">
                A real hello needs a <em>real inbox.</em>
              </h2>
            </div>
            <div className="md:col-span-6 md:col-start-7" data-reveal>
              <p className="body-copy">
                This concept demonstrates the intended inquiry flow — the
                fields, the tone and the confirmation state. It does not send,
                store or forward any information. A production version can be
                connected to an approved email address, CRM or inquiry system
                once the business details are confirmed.
              </p>
              <p className="mono-note mt-5">
                No data leaves this page. No submission is recorded.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
