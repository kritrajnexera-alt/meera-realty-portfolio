"use client";

import CountUp from "react-countup";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { stats } from "@/data/site";

export default function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="border-y border-line bg-cream py-16">
      <div className="mx-auto grid max-w-content grid-cols-2 gap-8 px-5 sm:grid-cols-4 lg:px-8">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <p className="display text-4xl font-semibold text-forest sm:text-5xl">
              {s.prefix}
              {inView ? (
                <CountUp end={s.value} duration={2} separator="," />
              ) : (
                0
              )}
              {s.suffix}
            </p>
            <p className="mt-2 text-xs uppercase tracking-wide text-stone">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
