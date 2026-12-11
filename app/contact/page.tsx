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

      <section className="section-tight relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-[8%] top-[18%] h-[560px] w-[560px] rounded-full bg-orange/25 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="dot-field pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-40"
        />

        <div className="shell relative z-10">
          <div className="text-center">
            <p className="eyebrow-center micro text-accent">Get in touch</p>
            <h2 className="h2 mx-auto mt-6 max-w-3xl">
              <span data-scroll-mask className="mask">
                <span className="mask-inner">Start with a</span>
              </span>
              <span data-scroll-mask className="mask">
                <span className="mask-inner">
                  <em>simple hello.</em>
                </span>
              </span>
            </h2>

            <p className="lead mx-auto mt-6 max-w-xl">
              Tell us a little about what you&rsquo;re working on. A drawing, a
              deadline or an idea is enough to begin.
            </p>
          </div>

          <dl className="mt-14 grid gap-8 border-t border-line pt-8 md:grid-cols-3">
            {contactDetails.map((detail, index) => (
              <div
                key={detail.label}
                className={
                  index > 0
                    ? "md:border-l md:border-line md:pl-8"
                    : undefined
                }
                data-reveal
              >
                <dt className="micro text-muted">{detail.label}</dt>
                <dd className="mt-3">
                  <span className="block text-lg">{detail.value}</span>
                  <span className="mono-note mt-2 block">{detail.note}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-14">
            <p className="micro text-center text-muted">Before you write</p>
            <ul className="mt-4 grid gap-4 border-t border-line pt-4 sm:grid-cols-2 lg:grid-cols-4">
              {beforeYouWrite.map((item, index) => (
                <li
                  key={item}
                  className="flex gap-3 text-sm"
                  data-reveal
                >
                  <span className="micro pt-0.5 text-accent">
                    0{index + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-16">
            <ContactForm />
          </div>

          <p className="mono-note mx-auto mt-8 max-w-xl text-center">
            Official email, business hours and a confirmed studio address will
            replace the placeholders above.
          </p>
        </div>
      </section>

      <section className="section section-rule">
        <div className="shell text-center">
          <p className="eyebrow-center micro text-accent">
            A note on the prototype
          </p>
          <h2 className="h2 mx-auto mt-6 max-w-3xl">
            A real hello needs a <em>real inbox.</em>
          </h2>
          <p className="body-copy mx-auto mt-6 max-w-2xl">
            This concept demonstrates the intended inquiry flow — the fields,
            the tone and the confirmation state. It does not send, store or
            forward any information. A production version can be connected to
            an approved email address, CRM or inquiry system once the business
            details are confirmed.
          </p>
          <p className="mono-note mt-5">
            No data leaves this page. No submission is recorded.
          </p>
        </div>
      </section>
    </>
  );
}
