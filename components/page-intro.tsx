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
      className="shell border-b border-line pb-10 pt-[clamp(46px,6.5vw,92px)] md:pb-12"
    >
      <div className="grid grid-cols-12 gap-x-6 gap-y-10">
        <div className="col-span-12 lg:col-span-8">
          <p className="eyebrow-row micro text-accent" data-intro-fade>
            {eyebrow}
          </p>
          <h1 className="h1 h1-page mt-6">{title}</h1>
        </div>

        <div className="col-span-12 flex flex-col justify-end gap-7 lg:col-span-4 lg:pb-1">
          <p className="lead" data-intro-fade>
            {lead}
          </p>
          {aside ? (
            <div
              className="border-t border-line pt-4"
              data-intro-fade
            >
              {aside}
            </div>
          ) : null}
        </div>
      </div>

      <div className="mt-10 h-px w-full bg-line" data-intro-rule />
    </section>
  );
}
