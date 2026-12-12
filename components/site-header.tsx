"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import BrandLogo from "@/components/brand-logo";
import { ArrowUpRight } from "@/components/icons";
import ThemeToggle from "@/components/theme-toggle";
import { useLenisInstance } from "@/components/smooth-scroll";
import { nav as navItems } from "@/lib/content";

const mobileItems = [...navItems, { label: "Contact", href: "/contact" }];

export default function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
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

    previousFocus.current = document.activeElement as HTMLElement | null;
    lenis?.stop();
    document.body.style.overflow = "hidden";

    const main = document.querySelector("main");
    const footer = document.querySelector("footer");
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");

    const menu = menuRef.current;
    let focusAttempts = 0;
    const focusTimer = window.setInterval(() => {
      const link = menu?.querySelector<HTMLElement>(".mobile-menu-link");
      if (!link) return;

      link.focus({ preventScroll: true });
      focusAttempts += 1;

      const active = document.activeElement;
      const settled =
        active === link ||
        focusAttempts > 12 ||
        !menu ||
        menu.getAttribute("data-open") !== "true" ||
        (menu.contains(active) && active !== link);

      if (settled) window.clearInterval(focusTimer);
    }, 40);

    const getFocusables = () => {
      const items: HTMLElement[] = [];
      if (toggleRef.current) items.push(toggleRef.current);
      menu
        ?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")
        .forEach((element) => items.push(element));
      return items;
    };

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }

      if (event.key !== "Tab") return;

      const focusables = getFocusables();
      if (!focusables.length) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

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
      window.clearInterval(focusTimer);
      window.removeEventListener("keydown", onKey);
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      document.body.style.overflow = "";
      lenis?.start();

      const target = previousFocus.current;
      if (target && document.contains(target)) target.focus();
    };
  }, [open, lenis]);

  return (
    <>
      {!open ? (
        <div className="topline hidden md:block">
          <div className="shell flex h-8 items-center justify-between">
            <span className="micro">Architecture / Interior / Print</span>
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
      ) : null}

      <header className="site-header" data-scrolled={scrolled}>
        <div className="shell flex h-full items-center justify-between gap-6">
          <Link
            href="/"
            className="brand flex items-center gap-3"
            aria-label="CAM Design Group — home"
            tabIndex={open ? -1 : undefined}
          >
            <BrandLogo
              variant="light"
              layout="monogram"
              className="brand-lockup--header"
            />
            <span>
              <span className="brand-name block">CAM DESIGN GROUP</span>
              <span className="brand-sub block">Architecture / Interior / Print</span>
            </span>
          </Link>

          <nav
            className="hidden items-center gap-5 lg:flex xl:gap-8"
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

            <ThemeToggle />
          </nav>

          <button
            ref={toggleRef}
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
        ref={menuRef}
        className="mobile-menu lg:hidden"
        data-open={open}
        aria-hidden={!open}
        role="dialog"
        aria-modal={open ? true : undefined}
        aria-label="Menu"
        inert={!open}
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
          <div className="flex items-center justify-between gap-4 xs:col-span-2">
            <span className="micro text-muted">Appearance</span>
            <ThemeToggle />
          </div>

          <div>
            <p className="micro text-muted">Location</p>
            <p className="mt-2 text-sm">Iloilo, Philippines</p>
          </div>
          <div>
            <p className="micro text-muted">Inquiries</p>
            <a
              href="mailto:camdesigngroup@gmail.com"
              className="mt-2 block break-words text-sm"
            >
              camdesigngroup@gmail.com
            </a>
          </div>
          <p className="micro text-muted xs:col-span-2">
            Concept prototype — details to be confirmed.
          </p>
        </div>
      </div>
    </>
  );
}
