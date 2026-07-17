"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Phone, Mail, MapPin } from "lucide-react";
import Reveal from "./Reveal";
import { site } from "@/data/site";

const FORM_ENDPOINT = site.formspreeId
  ? `https://formspree.io/f/${site.formspreeId}`
  : "";

export default function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const validate = () => {
    const e = {};
    if (!values.name.trim()) e.name = "Please tell me your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "A valid email helps me reply.";
    if (values.message.trim().length < 10)
      e.message = "A sentence or two is enough.";
    return e;
  };

  const handleChange = (e) =>
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) return;

    if (!FORM_ENDPOINT) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: JSON.stringify(values),
      });
      if (res.ok) {
        setStatus("sent");
        setValues({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="bg-forest py-22 text-cream lg:py-30">
      <div className="mx-auto max-w-content px-5 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="eyebrow text-forest-light">Let&apos;s talk</p>
            <h2 className="display mt-3 text-4xl font-semibold sm:text-5xl">
              Tell me what you&apos;re looking for
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-cream/80">
              No pressure, no spam — just an honest first conversation about your
              move. I reply to every message myself.
            </p>

            <ul className="mt-8 space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-forest-light" aria-hidden="true" />
                <a href={`tel:${site.phoneHref}`} className="hover:text-white">
                  {site.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-forest-light" aria-hidden="true" />
                <a href={`mailto:${site.email}`} className="hover:text-white">
                  {site.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-forest-light" aria-hidden="true" />
                <span>{site.region}</span>
              </li>
            </ul>

            <div className="mt-8 overflow-hidden rounded-lg border border-cream/15">
              <iframe
                title="Map of Bengaluru"
                src="https://www.openstreetmap.org/export/embed.html?bbox=77.50%2C12.90%2C77.75%2C13.10&layer=mapnik"
                className="h-44 w-full"
                loading="lazy"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-lg bg-cream p-6 text-charcoal shadow-lift sm:p-8"
            >
              {status === "sent" && (
                <p
                  role="status"
                  className="mb-4 rounded-lg bg-forest/10 px-4 py-3 text-sm text-forest"
                >
                  Thank you — your message is on its way. I&apos;ll be in touch soon.
                </p>
              )}
              {status === "error" && (
                <p
                  role="alert"
                  className="mb-4 rounded-lg bg-terracotta/10 px-4 py-3 text-sm text-terracotta"
                >
                  Something went wrong. Please email me directly at {site.email}.
                </p>
              )}

              <div className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={values.name}
                    onChange={handleChange}
                    aria-invalid={!!errors.name}
                    className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm outline-none focus:border-forest"
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-terracotta">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={handleChange}
                    aria-invalid={!!errors.email}
                    className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm outline-none focus:border-forest"
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-terracotta">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={values.message}
                    onChange={handleChange}
                    aria-invalid={!!errors.message}
                    className="mt-1 w-full resize-none rounded-lg border border-line bg-white px-3 py-2.5 text-sm outline-none focus:border-forest"
                    placeholder="I'm looking for…"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-terracotta">{errors.message}</p>
                  )}
                </div>

                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.98 }}
                  disabled={status === "sending"}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-forest px-6 py-3 text-sm font-medium text-cream transition-colors hover:bg-forest-dark disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {status === "sending" ? "Sending…" : "Send message"}
                </motion.button>
                <p className="text-center text-xs text-stone">
                  {site.formspreeId
                    ? "Secured via Formspree."
                    : "Set NEXT_PUBLIC_FORMSPREE_ID in .env to enable."}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
