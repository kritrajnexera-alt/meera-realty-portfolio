"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { site } from "@/data/site";

const links = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#listings", label: "Listings" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

function useActiveSection() {
  const [active, setActive] = useState("#about");
  useEffect(() => {
    const ids = ["about", "services", "listings", "testimonials", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return active;
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-cream/90 backdrop-blur-md shadow-soft"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-content items-center justify-between px-5 py-4 lg:px-8"
      >
        <a
          href="#main"
          className="display text-xl font-semibold tracking-tight text-charcoal"
        >
          {site.firstName}
          <span className="text-forest">.</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                aria-current={active === l.href ? "true" : undefined}
                className={`relative text-sm transition-colors hover:text-forest ${
                  active === l.href ? "text-forest" : "text-charcoal"
                }`}
              >
                {l.label}
                {active === l.href && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1 left-0 h-[2px] w-full bg-forest"
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={site.formspreeId ? "#contact" : `tel:${site.phoneHref}`}
          className="hidden rounded-lg bg-forest px-4 py-2 text-sm font-medium text-cream transition-colors hover:bg-forest-dark md:inline-block"
        >
          Book a call
        </a>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg p-2 text-charcoal md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-y-0 right-0 z-50 flex w-72 flex-col bg-cream px-6 py-8 shadow-lift md:hidden"
          >
            <div className="mb-8 flex items-center justify-between">
              <span className="display text-xl font-semibold">
                {site.firstName}
                <span className="text-forest">.</span>
              </span>
              <button
                type="button"
                aria-label="Close menu"
                className="rounded-lg p-2"
                onClick={() => setOpen(false)}
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <ul className="flex flex-col gap-6">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="display text-2xl font-medium text-charcoal hover:text-forest"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={`tel:${site.phoneHref}`}
              className="mt-10 rounded-lg bg-forest px-4 py-3 text-center font-medium text-cream"
              onClick={() => setOpen(false)}
            >
              Call {site.phone}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
