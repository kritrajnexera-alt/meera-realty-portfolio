import { site } from "@/data/site";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-cream">
      <div className="mx-auto max-w-content px-5 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <a
              href="#main"
              className="display text-2xl font-semibold tracking-tight"
            >
              {site.firstName}
              <span className="text-forest">.</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-stone">
              {site.role} helping families find the right home in {site.city}.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="eyebrow text-charcoal">Quick links</h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href="#about" className="text-stone hover:text-forest">About</a></li>
              <li><a href="#services" className="text-stone hover:text-forest">Services</a></li>
              <li><a href="#listings" className="text-stone hover:text-forest">Listings</a></li>
              <li><a href="#testimonials" className="text-stone hover:text-forest">Testimonials</a></li>
              <li><a href="#contact" className="text-stone hover:text-forest">Contact</a></li>
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow text-charcoal">Get in touch</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-2 text-stone">
                <Phone className="h-4 w-4 text-forest" aria-hidden="true" />
                <a href={`tel:${site.phoneHref}`} className="hover:text-forest">{site.phone}</a>
              </li>
              <li className="flex items-center gap-2 text-stone">
                <Mail className="h-4 w-4 text-forest" aria-hidden="true" />
                <a href={`mailto:${site.email}`} className="hover:text-forest">{site.email}</a>
              </li>
              <li className="flex items-center gap-2 text-stone">
                <MapPin className="h-4 w-4 text-forest" aria-hidden="true" />
                <span>{site.region}</span>
              </li>
            </ul>
            <div className="mt-5 flex gap-4">
              {site.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-stone hover:text-forest"
                  aria-label={s.label}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-12 text-xs text-stone">
          © {year} {site.name}. All rights reserved. RERA-registered.
        </p>
      </div>
    </footer>
  );
}
