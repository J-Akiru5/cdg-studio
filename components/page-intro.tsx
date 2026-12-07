import type { ReactNode } from "react";

type PageIntroProps = {
  eyebrow: string;
  title: ReactNode;
  lead: string;
  aside?: ReactNode;
};

export default function PageIntro({
  eyebrow,
  title,
  lead,
  aside,
}: PageIntroProps) {
  return (
    <section
      data-page-intro
      className="shell border-b border-line pb-10 pt-[clamp(50px,6.5vw,100px)] text-center md:pb-12"
    >
      <p className="eyebrow-center micro text-accent" data-intro-fade>
        {eyebrow}
      </p>

      <h1 className="h1 h1-page mx-auto mt-7 max-w-[1500px]">{title}</h1>

      <p className="lead mx-auto mt-7 max-w-2xl" data-intro-fade>
        {lead}
      </p>

      {aside ? (
        <div
          className="mx-auto mt-8 max-w-xl border-t border-line pt-4"
          data-intro-fade
        >
          {aside}
        </div>
      ) : null}

      <div className="mt-10 h-px w-full bg-line" data-intro-rule />
    </section>
  );
}
