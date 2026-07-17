"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "./Reveal";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);

  const next = useCallback(() => {
    setDir(1);
    setIndex((i) => (i + 1) % testimonials.length);
  }, []);
  const prev = useCallback(() => {
    setDir(-1);
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [next]);

  const t = testimonials[index];

  return (
    <section id="testimonials" className="bg-cream py-22 lg:py-30">
      <div className="mx-auto max-w-content px-5 lg:px-8">
        <Reveal>
          <p className="eyebrow text-center text-forest">Kind words</p>
          <h2 className="display mt-3 text-center text-4xl font-semibold sm:text-5xl">
            What clients say
          </h2>
        </Reveal>

        <div className="relative mx-auto mt-12 max-w-3xl">
          <Quote className="mx-auto mb-6 h-8 w-8 text-forest/30" aria-hidden="true" />

          <div className="relative min-h-[260px]">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.figure
                key={index}
                custom={dir}
                initial={{ opacity: 0, x: dir * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -40 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="text-center"
              >
                <blockquote className="display text-2xl font-light leading-snug text-charcoal sm:text-3xl">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-8 flex items-center justify-center gap-4">
                  <span className="relative h-12 w-12 overflow-hidden rounded-full">
                    <Image
                      src={t.photo}
                      alt={t.name}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </span>
                  <span className="text-left">
                    <span className="block font-medium text-charcoal">{t.name}</span>
                    <span className="block text-sm text-stone">{t.location}</span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="rounded-full border border-line p-2 text-charcoal transition-colors hover:border-forest hover:text-forest"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <ul className="flex gap-2" aria-hidden="true">
              {testimonials.map((_, i) => (
                <li
                  key={i}
                  className={`h-2 w-2 rounded-full transition-colors ${
                    i === index ? "bg-forest" : "bg-line"
                  }`}
                />
              ))}
            </ul>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="rounded-full border border-line p-2 text-charcoal transition-colors hover:border-forest hover:text-forest"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
