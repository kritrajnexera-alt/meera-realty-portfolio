"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Reveal from "./Reveal";
import { about, site } from "@/data/site";

export default function About() {
  return (
    <section id="about" className="bg-cream py-22 lg:py-30">
      <div className="mx-auto max-w-content px-5 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative overflow-hidden rounded-lg shadow-soft">
              <Image
                src={site.photo}
                alt={site.photoAlt}
                width={900}
                height={1100}
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="aspect-[4/5] object-cover"
              />
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="eyebrow text-forest">About me</p>
              <h2 className="display mt-3 text-4xl font-semibold sm:text-5xl">
                {about.heading}
              </h2>
            </Reveal>

            <div className="mt-6 space-y-4 text-stone">
              {about.bio.map((p, i) => (
                <Reveal key={i} delay={0.05 * (i + 1)}>
                  <p className="leading-relaxed">{p}</p>
                </Reveal>
              ))}
            </div>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {about.credentials.map((c, i) => (
                <Reveal key={c} delay={0.04 * i}>
                  <li className="flex items-start gap-2 text-sm text-charcoal">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                    <span>{c}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
