"use client";

import { motion } from "framer-motion";
import { Home, Key, TrendingUp, Globe } from "lucide-react";
import Reveal from "./Reveal";
import { services } from "@/data/site";

const icons = { Home, Key, TrendingUp, Globe };

export default function Services() {
  return (
    <section id="services" className="bg-charcoal py-22 text-cream lg:py-30">
      <div className="mx-auto max-w-content px-5 lg:px-8">
        <Reveal>
          <p className="eyebrow text-forest-light">How I help</p>
          <h2 className="display mt-3 text-4xl font-semibold sm:text-5xl">
            Services built around your move
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => {
            const Icon = icons[s.icon] || Home;
            return (
              <Reveal key={s.title} delay={0.06 * i}>
                <motion.article
                  whileHover={{ y: -6 }}
                  transition={{ type: "tween", duration: 0.25 }}
                  className="h-full rounded-lg border border-cream/10 bg-white/[0.04] p-6 shadow-soft transition-colors hover:border-forest-light"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-forest/30 text-cream">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream/70">
                    {s.text}
                  </p>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
