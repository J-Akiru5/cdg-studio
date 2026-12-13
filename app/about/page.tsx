import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "The principal",
  description:
    "Charles Alain L. Matiling, principal architect of CAM Design Group — a career from Iloilo to Manila, Palawan and back, with selected clients from the 2022 company profile.",
};

const timeline = [
  {
    year: "2002",
    place: "Iloilo",
    title: "Que Design Intl.",
    copy: "Started his career at the Iloilo-based practice.",
  },
  {
    year: "2005",
    place: "Manila",
    title: "G&W Architects / Rchitects Inc.",
    copy: "Five years as a senior designer at G&W Architects, Ortigas. High-rise residential, condominium and international mixed-use work with Rchitects Inc., Makati.",
  },
  {
    year: "2008",
    place: "Palawan",
    title: "Palawan resort team",
    copy: "Assembled a team for island-resort developments in Palawan.",
  },
  {
    year: "Present",
    place: "Iloilo",
    title: "CAM Design Group",
    copy: "Leading design and build work for private and corporate clients.",
  },
];

const clients = [
  "Megaworld Iloilo",
  "GMA Iloilo",
  "Boracay Ocean Club Beach Resort",
  "Citadines Amigo Iloilo",
  "Maxicare Healthcare Corporation",
  "QBE Insurance Group",
  "Department of Tourism Boracay",
  "The Auhana Boracay",
];

const principles = ["Function", "Beauty", "Economy", "Consequence"];

const nextLinks = [
  {
    href: "/studio",
    index: "01",
    label: "The studio",
    copy: "The practice, its principles and its approach.",
  },
  {
    href: "/work",
    index: "02",
    label: "Selected work",
    copy: "Projects and studies from the company archive.",
  },
  {
    href: "/contact",
    index: "03",
    label: "Contact",
    copy: "Start a conversation about a project.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section
        className={styles.hero}
        data-page-intro
        aria-labelledby="about-title"
      >
        <div className={`shell ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <p
              className="eyebrow-row micro text-accent"
              data-intro-fade
            >
              About / The principal
            </p>

            <h1 id="about-title" className={styles.title}>
              <span className="mask">
                <span className="mask-inner">The architect</span>
              </span>{" "}
              <span className="mask">
                <span className="mask-inner">behind the</span>
              </span>{" "}
              <span className="mask">
                <span className="mask-inner">
                  <em>practice.</em>
                </span>
              </span>
            </h1>

            <p className={styles.heroName} data-intro-fade>
              Charles Alain L. Matiling
            </p>

            <p
              className={`lead ${styles.heroLead}`}
              data-intro-fade
            >
              Principal architect, CAM Design Group. Iloilo, Philippines.
            </p>

            <div className={styles.heroMeta} data-intro-fade>
              <div className={styles.metaItem}>
                <span className="micro text-muted">Based</span>
                <span className={styles.metaValue}>Iloilo, Philippines</span>
              </div>
              <div className={styles.metaItem}>
                <span className="micro text-muted">Practice</span>
                <span className={styles.metaValue}>CAM Design Group</span>
              </div>
              <div className={styles.metaItem}>
                <span className="micro text-muted">Career since</span>
                <span className={styles.metaValue}>2002</span>
              </div>
            </div>
          </div>

          <figure className={styles.portrait} data-intro-fade>
            <div className={styles.plateWrap}>
              <span className={styles.plateOffset} aria-hidden="true" />
              <div className={styles.plate}>
                <div className={styles.disc}>
                  <Image
                    src="/images/principal.jpg"
                    alt="Charles Alain L. Matiling, principal architect of CAM Design Group, in a portrait from the 2022 company profile."
                    fill
                    sizes="(max-width: 767px) 90vw, (max-width: 1023px) 440px, 540px"
                    className={styles.portraitImage}
                    preload
                  />
                </div>
              </div>
            </div>

            <figcaption className={styles.caption}>
              <span className="micro">Fig. 01 — Portrait / 2022 profile</span>
              <span className={`micro ${styles.captionName}`}>
                Charles Alain L. Matiling
              </span>
            </figcaption>
          </figure>
        </div>

        <div className={`shell ${styles.heroRuleWrap}`}>
          <div className="rule" data-intro-rule />
        </div>
      </section>

      <section
        id="profile"
        className="section"
        aria-labelledby="profile-heading"
      >
        <div className={`shell ${styles.profileGrid}`}>
          <div className={styles.profileAside}>
            <p className="eyebrow-row micro text-accent">01 / Profile</p>

            <h2 id="profile-heading" className={styles.profileTitle}>
              <span className="mask" data-scroll-mask>
                <span className="mask-inner">From Iloilo</span>
              </span>{" "}
              <span className="mask" data-scroll-mask>
                <span className="mask-inner">to Manila,</span>
              </span>{" "}
              <span className="mask" data-scroll-mask>
                <span className="mask-inner">
                  and <em>back.</em>
                </span>
              </span>
            </h2>

            <p className={`small ${styles.profileIntro}`}>
              A practice that has moved between Iloilo, Manila and Palawan —
              now based in Iloilo.
            </p>

            <dl className={styles.facts}>
              <div className={styles.fact}>
                <dt className="micro text-muted">Based</dt>
                <dd>Iloilo, Philippines</dd>
              </div>
              <div className={styles.fact}>
                <dt className="micro text-muted">Practice</dt>
                <dd>CAM Design Group</dd>
              </div>
              <div className={styles.fact}>
                <dt className="micro text-muted">Source</dt>
                <dd>2022 company profile</dd>
              </div>
            </dl>
          </div>

          <div className={styles.prose}>
            <p className="lead">
              Charles started his career in 2002 at Que Design Intl., an
              Iloilo-based practice.
            </p>
            <p className="body-copy">
              In 2005 he moved to Manila and joined G&amp;W Architects in
              Ortigas as a senior designer, spending five years with the firm.
            </p>
            <p className="body-copy">
              His Manila work also included projects with Arch. Bong Recio of
              Rchitects Inc., Makati — high-rise residential and condominium
              developments, and international mixed-use work.
            </p>
            <p className="body-copy">
              In 2008 he assembled a team for island-resort developments in
              Palawan. He is now based in Iloilo, leading design and build work
              for private and corporate clients through CAM Design Group.
            </p>
          </div>
        </div>
      </section>

      <section
        className={`section ${styles.timelineSection}`}
        aria-labelledby="timeline-heading"
      >
        <div className="shell">
          <div className={styles.timelineHead}>
            <div>
              <p className="eyebrow-row micro text-accent">02 / Experience</p>
              <h2 id="timeline-heading" className={`h2 ${styles.timelineTitle}`}>
                <span className="mask" data-scroll-mask>
                  <span className="mask-inner">A practice,</span>
                </span>{" "}
                <span className="mask" data-scroll-mask>
                  <span className="mask-inner">
                    in <em>sequence.</em>
                  </span>
                </span>
              </h2>
            </div>
            <p className={`small ${styles.timelineIntro}`}>
              Four moments from a career that moved from Iloilo to Manila,
              Palawan and back.
            </p>
          </div>

          <ol className={styles.timeline}>
            {timeline.map((entry) => (
              <li
                key={entry.year}
                className={styles.timelineItem}
                data-reveal
              >
                <div className={styles.yearRow}>
                  <span className={styles.year}>{entry.year}</span>
                  <span className="micro text-muted">{entry.place}</span>
                </div>
                <h3 className={`h3 ${styles.timelineItemTitle}`}>
                  {entry.title}
                </h3>
                <p className={`small ${styles.timelineCopy}`}>{entry.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="dark-band on-dark"
        aria-labelledby="philosophy-heading"
      >
        <div className={`shell section ${styles.philosophy}`}>
          <h2 id="philosophy-heading" className={styles.srOnly}>
            Practice philosophy
          </h2>

          <div className={styles.philosophyGrid}>
            <div>
              <p className={`eyebrow-row micro text-accent-soft ${styles.philosophyEyebrow}`}>
                03 / Practice philosophy
              </p>

              <blockquote className={styles.quote}>
                <p className={styles.quoteText}>
                  &ldquo;We practice architecture, planning and design
                  following the principles of function, beauty, economy and{" "}
                  <em>consequence.</em>&rdquo;
                </p>
                <footer className={`micro ${styles.quoteFooter}`}>
                  CAM Design Group / Practice philosophy
                </footer>
              </blockquote>
            </div>

            <ol
              className={styles.principleList}
              aria-label="Principles named in the practice philosophy"
            >
              {principles.map((principle, index) => (
                <li key={principle} className={styles.principle}>
                  <span className="micro text-accent-soft">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.principleTerm}>{principle}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section
        className="section section-rule"
        aria-labelledby="clients-heading"
      >
        <div className="shell">
          <div className={styles.clientsHead}>
            <div>
              <p className="eyebrow-row micro text-accent">
                Selected clients / 2022 profile
              </p>
              <h2 id="clients-heading" className={`h2 ${styles.clientsTitle}`}>
                <span className="mask" data-scroll-mask>
                  <span className="mask-inner">A selected</span>
                </span>{" "}
                <span className="mask" data-scroll-mask>
                  <span className="mask-inner">
                    <em>client list.</em>
                  </span>
                </span>
              </h2>
            </div>
            <p className={`small ${styles.clientsIntro}`}>
              Eight names from the 2022 company profile.
            </p>
          </div>

          <ul className={styles.clientGrid}>
            {clients.map((client, index) => (
              <li key={client} className={styles.clientRow} data-reveal>
                <span className={`micro ${styles.clientIndex}`}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className={styles.clientName}>{client}</span>
              </li>
            ))}
          </ul>

          <p className={`mono-note ${styles.clientsNote}`}>
            Names as listed in the 2022 company profile.
          </p>
        </div>
      </section>

      <section
        className="section-tight section-rule"
        aria-labelledby="next-heading"
      >
        <div className={`shell ${styles.next}`}>
          <p className="eyebrow-row micro text-accent">04 / Continue</p>
          <h2 id="next-heading" className={styles.nextTitle}>
            <span className="mask" data-scroll-mask>
              <span className="mask-inner">See the practice</span>
            </span>{" "}
            <span className="mask" data-scroll-mask>
              <span className="mask-inner">
                from another <em>angle.</em>
              </span>
            </span>
          </h2>

          <nav className={styles.nextLinks} aria-label="Explore the practice">
            {nextLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={styles.nextLink}
                data-reveal
              >
                <span className={`micro ${styles.nextIndex}`}>
                  {link.index}
                </span>
                <span className={styles.nextBody}>
                  <span className={styles.nextLabel}>{link.label}</span>
                  <span className={styles.nextCopy}>{link.copy}</span>
                </span>
                <span className={styles.nextArrow}>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </nav>

          <p className={`mono-note ${styles.sourceNote}`}>
            Biography and selected clients from the 2022 CAM Design Group
            company profile.
          </p>
        </div>
      </section>
    </>
  );
}
