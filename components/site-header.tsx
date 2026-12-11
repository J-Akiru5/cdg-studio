"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "@/components/icons";
import { useLenisInstance } from "@/components/smooth-scroll";
import { nav as navItems } from "@/lib/content";

const mobileItems = [...navItems, { label: "Contact", href: "/contact" }];

export default function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const lenis = useLenisInstance();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) {
      lenis?.start();
      document.body.style.overflow = "";
      return;
    }

    lenis?.stop();
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [open, lenis]);

  return (
    <>
      <div className="topline hidden md:block">
        <div className="shell flex h-8 items-center justify-between">
          <span className="micro">Architecture / Design / Print</span>
          <span className="micro hidden lg:block">Iloilo, Philippines</span>
          <span className="micro flex items-center gap-2">
            <span
              className="h-1.5 w-1.5 rounded-full bg-orange"
              aria-hidden="true"
            />
            Concept identity — details to follow
          </span>
        </div>
      </div>

      <header className="site-header" data-scrolled={scrolled}>
        <div className="shell flex h-full items-center justify-between gap-6">
          <Link
            href="/"
            className="brand flex items-center gap-3"
            aria-label="CDG — home"
          >
            <span className="brand-mark" aria-hidden="true">
              C.
            </span>
            <span>
              <span className="brand-name block">CDG</span>
              <span className="brand-sub block">Architecture / Design / Print</span>
            </span>
          </Link>

          <nav
            className="hidden items-center gap-8 lg:flex"
            aria-label="Primary"
          >
            {navItems.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="nav-link"
                  data-active={active}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}

            <Link
              href="/contact"
              className="nav-cta ml-2"
              data-active={pathname === "/contact"}
            >
              <span>Start an inquiry</span>
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          </nav>

          <button
            type="button"
            className="menu-toggle lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((current) => !current)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        className="mobile-menu lg:hidden"
        data-open={open}
        aria-hidden={!open}
      >
        <nav className="flex flex-col" aria-label="Mobile">
          {mobileItems.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              className="mobile-menu-link"
              onClick={() => setOpen(false)}
            >
              <span className="micro pt-2 text-muted">
                0{index + 1}
              </span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="grid gap-7 border-t border-line pt-7 xs:grid-cols-2">
          <div>
            <p className="micro text-muted">Location</p>
            <p className="mt-2 text-sm">Iloilo, Philippines</p>
          </div>
          <div>
            <p className="micro text-muted">Inquiries</p>
            <p className="mt-2 text-sm">To be provided</p>
          </div>
          <p className="micro text-muted xs:col-span-2">
            Concept prototype — details to be confirmed.
          </p>
        </div>
      </div>
    </>
  );
}
