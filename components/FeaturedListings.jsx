"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { BedDouble, Bath, Maximize, MapPin } from "lucide-react";
import Reveal from "./Reveal";
import { listings } from "@/data/listings";

export default function FeaturedListings() {
  const items = listings.slice(0, 6);
  return (
    <section id="listings" className="bg-cream py-22 lg:py-30">
      <div className="mx-auto max-w-content px-5 lg:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-forest">Current listings</p>
              <h2 className="display mt-3 text-4xl font-semibold sm:text-5xl">
                Featured homes
              </h2>
            </div>
            <p className="max-w-sm text-sm text-stone">
              A small, hand-picked selection. Every one of these I&apos;ve walked
              through myself.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((l, i) => (
            <Reveal key={l.slug} delay={0.06 * i}>
              <motion.article whileHover={{ y: -4 }} transition={{ duration: 0.25 }}>
                <Link
                  href={`/property/${l.slug}`}
                  className="group block overflow-hidden rounded-lg bg-white shadow-soft"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={l.images[0]}
                      alt={`${l.title}, ${l.address}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-cream/90 px-3 py-1 text-xs font-medium text-forest">
                      {l.status}
                    </span>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-1 text-xs text-stone">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {l.address}
                    </div>
                    <h3 className="display mt-1 text-xl font-semibold">
                      {l.title}
                    </h3>
                    <p className="mt-2 text-sm text-stone line-clamp-2">
                      {l.tagline}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
                      <span className="text-lg font-semibold text-forest">
                        {l.price}
                      </span>
                      <ul className="flex items-center gap-3 text-xs text-charcoal">
                        {l.beds && (
                          <li className="flex items-center gap-1">
                            <BedDouble className="h-4 w-4" aria-hidden="true" />
                            {l.beds}
                          </li>
                        )}
                        {l.baths && (
                          <li className="flex items-center gap-1">
                            <Bath className="h-4 w-4" aria-hidden="true" />
                            {l.baths}
                          </li>
                        )}
                        <li className="flex items-center gap-1">
                          <Maximize className="h-4 w-4" aria-hidden="true" />
                          {l.area}
                        </li>
                      </ul>
                    </div>
                  </div>
                </Link>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
