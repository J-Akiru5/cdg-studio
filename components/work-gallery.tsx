"use client";

import Image from "next/image";
import Link from "next/link";
import { createPortal } from "react-dom";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import gsap from "gsap";
import { ArrowUpRight, Close } from "@/components/icons";
import { useLenisInstance } from "@/components/smooth-scroll";
import WorkGlassLabel from "@/components/work-glass-label";
import { projects, type Project } from "@/lib/content";

const filters = [
  "All",
  "Architecture",
  "Detail",
  "Documentation",
  "Print",
] as const;

type Filter = (typeof filters)[number];

export default function WorkGallery() {
  const [filter, setFilter] = useState<Filter>("All");
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  const lastFocused = useRef<HTMLElement | null>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lenis = useLenisInstance();

  const active = activeSlug
    ? projects.find((project) => project.slug === activeSlug) ?? null
    : null;
  const isOpen = active !== null;

  const filtered =
    filter === "All"
      ? projects
      : projects.filter((project) => project.category === filter);

  const columnLayout =
    filtered.length === 1
      ? "columns-1 mx-auto max-w-[760px]"
      : filtered.length === 2
        ? "columns-1 sm:columns-2"
        : "columns-1 sm:columns-2 xl:columns-3";

  const close = useCallback(() => {
    const panel = panelRef.current;
    const backdrop = backdropRef.current;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduce || !panel || !backdrop) {
      setActiveSlug(null);
      return;
    }

    gsap
      .timeline({ onComplete: () => setActiveSlug(null) })
      .to(panel, { opacity: 0, y: 18, duration: 0.3, ease: "power2.in" })
      .to(backdrop, { opacity: 0, duration: 0.3 }, "<");
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const panel = panelRef.current;
    const backdrop = backdropRef.current;
    if (!panel || !backdrop) return;

    lenis?.stop();
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const previousFocus = lastFocused.current;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduce) {
      gsap.set(backdrop, { opacity: 1 });
      gsap.set(panel, { opacity: 1, y: 0 });
    } else {
      const timeline = gsap.timeline();
      timeline
        .fromTo(
          backdrop,
          { opacity: 0 },
          { opacity: 1, duration: 0.35, ease: "power2.out" },
        )
        .fromTo(
          panel,
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
          0.05,
        );
    }

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = panel.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      lenis?.start();
      document.body.style.overflow = "";
      previousFocus?.focus();
    };
  }, [isOpen, close, lenis]);

  const openProject = (project: Project, trigger: HTMLElement) => {
    lastFocused.current = trigger;
    setActiveSlug(project.slug);
  };

  const nextProject = () => {
    if (!active) return;

    const index = projects.findIndex(
      (project) => project.slug === active.slug,
    );
    const next = projects[(index + 1) % projects.length];
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    panelRef.current?.scrollTo({
      top: 0,
      behavior: reduce ? "auto" : "smooth",
    });
    setActiveSlug(next.slug);
    window.setTimeout(() => {
      document
        .getElementById("work-modal-title")
        ?.focus({ preventScroll: true });
    }, 60);

    if (panelRef.current && !reduce) {
      gsap.fromTo(
        panelRef.current,
        { opacity: 0.5 },
        { opacity: 1, duration: 0.4, ease: "power2.out" },
      );
    }
  };

  return (
    <>
      <h2 className="sr-only">Selected studies</h2>

      <div className="flex flex-col gap-6 border-b border-line pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div
          className="filter-chips flex flex-wrap gap-2"
          role="group"
          aria-label="Filter studies"
        >
          {filters.map((value) => {
            const count =
              value === "All"
                ? projects.length
                : projects.filter((project) => project.category === value)
                    .length;

            return (
              <button
                key={value}
                type="button"
                className="filter-chip"
                data-active={filter === value}
                aria-pressed={filter === value}
                onClick={() => setFilter(value)}
              >
                {value}
                <span className="count">{String(count).padStart(2, "0")}</span>
              </button>
            );
          })}
        </div>

        <span className="micro text-muted">
          {String(filtered.length).padStart(2, "0")} studies
        </span>
      </div>

      <div className={`mt-12 gap-8 ${columnLayout}`}>
        {filtered.map((project, index) => {
          const aspect =
            project.aspect === "portrait" ? "aspect-[4/5]" : "aspect-[4/3]";

          return (
            <button
              key={`${filter}-${project.slug}`}
              type="button"
              className="work-card work-grid-item mb-10 w-full break-inside-avoid text-left"
              style={{ "--i": index } as CSSProperties}
              data-cursor="view"
              aria-haspopup="dialog"
              onClick={(event) =>
                openProject(project, event.currentTarget)
              }
            >
              <div className={`work-media relative w-full ${aspect}`}>
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  className="object-cover"
                />
                <WorkGlassLabel project={project} />
              </div>
            </button>
          );
        })}
      </div>

      {active
        ? createPortal(
        <div
          className="work-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="work-modal-title"
        >
          <div
            ref={backdropRef}
            className="work-modal-backdrop"
            onClick={close}
            aria-hidden="true"
          />

          <div ref={panelRef} className="work-modal-panel">
            <div className="work-modal-toolbar">
              <button
                ref={closeRef}
                type="button"
                className="work-modal-close"
                aria-label="Close study"
                onClick={close}
              >
                <Close className="h-4 w-4" />
              </button>
            </div>

            <div className="grid md:grid-cols-12">
              <div className="bg-paper-deep md:col-span-7">
                <div className="relative aspect-[4/3] sm:aspect-[4/5] md:aspect-auto md:h-full md:min-h-[560px]">
                  <Image
                    src={active.image}
                    alt={active.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 60vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="flex flex-col p-6 sm:p-8 md:col-span-5 md:p-10">
                <div className="flex items-start justify-between gap-4 pr-12">
                  <span className="micro text-muted">
                    STUDY {active.no}
                  </span>
                  <span className="micro text-accent">
                    {active.category.toUpperCase()}
                  </span>
                </div>

                <h2
                  id="work-modal-title"
                  className="h2 mt-7 text-[clamp(2rem,3.4vw,3.1rem)]"
                  tabIndex={-1}
                >
                  {active.title}
                </h2>

                <p className="body-copy mt-4">{active.description}</p>

                <dl className="mt-8 border-t border-line">
                  {[
                    ["Tag", active.tag],
                    ["Year", active.year],
                    ["Location", active.location],
                    ["Status", "Visual placeholder"],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="flex items-baseline justify-between gap-4 border-b border-line py-3"
                    >
                      <dt className="micro text-muted">{label}</dt>
                      <dd className="text-right text-sm">{value}</dd>
                    </div>
                  ))}
                </dl>

                <p className="mono-note mt-6">
                  Placeholder study — not a confirmed CAM Design Group project. Replace
                  with approved project details before launch.
                </p>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-5 pt-8">
                  <Link href="/contact" className="text-link">
                    Start an inquiry
                    <ArrowUpRight className="arrow h-3 w-3" />
                  </Link>

                  <button
                    type="button"
                    className="text-link"
                    onClick={nextProject}
                  >
                    Next study
                    <ArrowUpRight className="arrow h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>,
        document.body,
      ) : null}
    </>
  );
}
