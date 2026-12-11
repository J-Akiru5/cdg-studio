"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpRight, Plus } from "@/components/icons";
import { services } from "@/lib/content";

export default function ServicesAccordion() {
  const [open, setOpen] = useState(0);
  const [preview, setPreview] = useState<number | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const positioned = useRef(false);
  const xTo = useRef<((value: number) => void) | null>(null);
  const yTo = useRef<((value: number) => void) | null>(null);

  useEffect(() => {
    const element = previewRef.current;
    if (!element) return;

    xTo.current = gsap.quickTo(element, "x", {
      duration: 0.45,
      ease: "power3.out",
    });
    yTo.current = gsap.quickTo(element, "y", {
      duration: 0.45,
      ease: "power3.out",
    });
  }, []);

  useEffect(() => {
    const element = previewRef.current;
    if (!element) return;

    gsap.to(element, {
      opacity: preview === null ? 0 : 1,
      duration: 0.28,
      overwrite: true,
    });
  }, [preview]);

  const placePreview = (clientX: number, clientY: number) => {
    const element = previewRef.current;
    if (!element) return;

    const maxX = window.innerWidth - 320;
    const x = Math.max(16, Math.min(clientX + 26, maxX));
    const y = Math.max(16, Math.min(clientY - 90, window.innerHeight - 250));

    if (!positioned.current) {
      gsap.set(element, { x, y });
      positioned.current = true;
    } else {
      xTo.current?.(x);
      yTo.current?.(y);
    }
  };

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    placePreview(event.clientX, event.clientY);
  };

  return (
    <div
      className="mt-10"
      onPointerMove={handleMove}
      onPointerLeave={() => setPreview(null)}
    >
      {services.map((service, index) => {
        const isOpen = open === index;

        return (
          <div
            key={service.no}
            className="service-row"
            data-open={isOpen}
          >
            <button
              type="button"
              className="service-trigger"
              aria-expanded={isOpen}
              aria-controls={`service-panel-${index}`}
              onClick={() => setOpen(isOpen ? -1 : index)}
              onPointerEnter={(event) => {
                if (event.pointerType === "touch") return;
                placePreview(event.clientX, event.clientY);
                setPreview(index);
              }}
            >
              <span className="micro text-muted">{service.no}</span>

              <span>
                <span className="h3 service-title block text-[1.3rem]">
                  {service.title}
                </span>
                <span className="micro mt-2 block text-muted">
                  {service.tag}
                </span>
              </span>

              <span className="service-summary small">
                {service.description}
              </span>

              <span className="service-plus" aria-hidden="true">
                <Plus className="h-3.5 w-3.5" />
              </span>
            </button>

            <div
              id={`service-panel-${index}`}
              className="acc-panel"
              data-open={isOpen}
              role="region"
              aria-label={`${service.title} details`}
              inert={!isOpen}
            >
              <div className="acc-inner">
                <div className="glass-panel glass-warm mb-8 p-6 md:ml-[70px] md:p-8">
                  <div className="relative z-10 grid gap-8 md:grid-cols-12">
                    <div className="md:col-span-5">
                    <p className="body-copy">{service.description}</p>
                    <p className="mono-note mt-4 max-w-xs">{service.note}</p>
                    <Link href="/contact" className="text-link mt-6">
                      Discuss this service
                      <ArrowUpRight className="arrow h-3 w-3" />
                    </Link>
                  </div>

                    <ul className="md:col-span-4 md:col-start-8">
                      {service.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex gap-3 border-b border-line py-2.5 text-sm"
                        >
                          <span className="text-accent" aria-hidden="true">
                            /
                          </span>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      <div
        ref={previewRef}
        className="service-preview hidden lg:block"
        aria-hidden="true"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-paper-deep">
          {services.map((service, index) => (
            <Image
              key={service.preview}
              src={service.preview}
              alt=""
              fill
              sizes="280px"
              className="object-cover transition-opacity duration-300"
              style={{ opacity: preview === index ? 1 : 0 }}
            />
          ))}
        </div>
        <div className="mt-2 flex items-start justify-between gap-4">
          <span className="mono-note">
            {preview !== null ? `${services[preview].no} / PREVIEW` : "— / PREVIEW"}
          </span>
          <span className="mono-note">PLACEHOLDER</span>
        </div>
      </div>
    </div>
  );
}
