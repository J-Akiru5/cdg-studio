"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const lightweight = window.matchMedia(
      "(max-width: 767px), (pointer: coarse)",
    ).matches;

    if (reduce) return;

    const ctx = gsap.context(() => {
      /* ----------------------------- hero ----------------------------- */
      const hero = document.querySelector<HTMLElement>("[data-hero]");

      if (hero) {
        const tl = gsap.timeline({
          delay: 0.12,
          defaults: { ease: "power4.out" },
        });

        const masks = hero.querySelectorAll(".mask-inner");
        if (masks.length > 0) {
          tl.to(masks, {
            y: 0,
            duration: 1.15,
            stagger: 0.1,
          });
        }

        const panel = hero.querySelector("[data-hero-panel]");
        if (panel) {
          tl.fromTo(
            panel,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 1.2 },
            0.05,
          );
        }

        const fades = hero.querySelectorAll("[data-hero-fade]");
        if (fades.length > 0) {
          tl.to(
            fades,
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              stagger: 0.08,
            },
            0.5,
          );
        }
      }

      /* -------------------------- page intro -------------------------- */
      const intro = document.querySelector<HTMLElement>("[data-page-intro]");

      if (intro) {
        const tl = gsap.timeline({
          delay: 0.12,
          defaults: { ease: "power4.out" },
        });

        tl.to(intro.querySelectorAll(".mask-inner"), {
          y: 0,
          duration: 1.05,
          stagger: 0.09,
        })
          .fromTo(
            intro.querySelectorAll("[data-intro-rule]"),
            { scaleX: 0 },
            { scaleX: 1, duration: 1.2, ease: "power2.out" },
            0.15,
          )
          .to(
            intro.querySelectorAll("[data-intro-fade]"),
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              stagger: 0.07,
            },
            0.35,
          );
      }

      /* ------------------------ scroll reveals ------------------------ */
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 92%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.95,
            ease: "power3.out",
            stagger: 0.07,
            overwrite: true,
          }),
      });

      gsap.utils
        .toArray<HTMLElement>("[data-scroll-mask]")
        .forEach((element) => {
          gsap.to(element.querySelectorAll(".mask-inner"), {
            y: 0,
            duration: 1.05,
            ease: "power4.out",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
          });
        });

      if (!lightweight) {
        /* --------------------------- parallax --------------------------- */
        gsap.utils
          .toArray<HTMLElement>("[data-parallax]")
          .forEach((element) => {
            const image = element.querySelector("img");
            if (!image) return;

            gsap.fromTo(
              image,
              { yPercent: -4.5 },
              {
                yPercent: 4.5,
                ease: "none",
                scrollTrigger: {
                  trigger: element,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.7,
                },
              },
            );
          });

        /* -------------------------- line drawings ----------------------- */
        gsap.utils
          .toArray<SVGElement>("svg")
          .filter((svg) => svg.querySelector("[data-draw]"))
          .forEach((svg) => {
            const paths = svg.querySelectorAll<SVGPathElement>("[data-draw]");
            const timeline = gsap.timeline({
              scrollTrigger: {
                trigger: svg,
                start: "top 86%",
                end: "bottom 45%",
                scrub: 0.9,
              },
            });

            paths.forEach((path) => {
              const length = path.getTotalLength();
              if (!length) return;

              gsap.set(path, {
                strokeDasharray: length,
                strokeDashoffset: length,
              });

              timeline.to(
                path,
                { strokeDashoffset: 0, ease: "none", duration: 1 },
                0,
              );
            });
          });

        /* ------------------------- process line ------------------------- */
        const processLine = document.querySelector<HTMLElement>(
          "[data-process-line]",
        );

        if (processLine?.parentElement) {
          gsap.fromTo(
            processLine,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: processLine.parentElement,
                start: "top 82%",
                end: "bottom 62%",
                scrub: 0.8,
              },
            },
          );
        }
      }
    });

    const refreshA = window.setTimeout(() => ScrollTrigger.refresh(), 300);
    const refreshB = window.setTimeout(() => ScrollTrigger.refresh(), 1000);

    return () => {
      window.clearTimeout(refreshA);
      window.clearTimeout(refreshB);
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
