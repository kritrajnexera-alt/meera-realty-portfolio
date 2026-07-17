"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { site } from "@/data/site";

const fade = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] },
});

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden">
      <Image
        src={site.heroImage}
        alt="A sunlit modern Bengaluru home at golden hour"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/55 to-charcoal/20" />
      <div className="absolute inset-0 bg-charcoal/10" />

      <div className="relative z-10 mx-auto w-full max-w-content px-5 pb-20 pt-28 lg:px-8">
        <motion.p {...fade(0)} className="eyebrow text-cream/80">
          {site.role} · {site.city}
        </motion.p>
        <motion.h1
          {...fade(0.12)}
          className="display mt-5 max-w-3xl text-5xl font-semibold text-cream sm:text-6xl lg:text-7xl"
        >
          {site.name}
        </motion.h1>
        <motion.p
          {...fade(0.24)}
          className="mt-6 max-w-xl text-lg font-light leading-relaxed text-cream/90 sm:text-xl"
        >
          {site.tagline}
        </motion.p>
        <motion.p
          {...fade(0.36)}
          className="mt-4 max-w-xl text-sm leading-relaxed text-cream/70"
        >
          {site.heroSub}
        </motion.p>

        <motion.div {...fade(0.5)} className="mt-9 flex flex-wrap items-center gap-4">
          <a
            href="#listings"
            className="rounded-lg bg-forest px-6 py-3 text-sm font-medium text-cream shadow-lift transition-colors hover:bg-forest-dark"
          >
            View featured homes
          </a>
          <a
            href="#contact"
            className="rounded-lg border border-cream/40 px-6 py-3 text-sm font-medium text-cream transition-colors hover:bg-cream/10"
          >
            Work with me
          </a>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-cream/80 hover:text-cream"
      >
        <ArrowDown className="h-6 w-6 animate-bounce" />
      </motion.a>
    </section>
  );
}
