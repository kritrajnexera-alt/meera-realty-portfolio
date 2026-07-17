import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  BedDouble,
  Bath,
  Maximize,
  MapPin,
  Check,
  ArrowLeft,
} from "lucide-react";
import { listings, getListing } from "@/data/listings";
import { site } from "@/data/site";

export function generateStaticParams() {
  return listings.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const listing = getListing(slug);
  if (!listing) return {};
  return {
    title: `${listing.title} — ${listing.address}`,
    description: listing.tagline,
    openGraph: {
      title: `${listing.title} · ${listing.price}`,
      description: listing.tagline,
      images: [listing.images[0]],
    },
  };
}

export default async function PropertyDetail({ params }) {
  const { slug } = await params;
  const listing = getListing(slug);
  if (!listing) notFound();

  return (
    <article className="bg-cream">
      <div className="mx-auto max-w-content px-5 pt-28 lg:px-8">
        <Link
          href="/#listings"
          className="inline-flex items-center gap-2 text-sm text-stone hover:text-forest"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to listings
        </Link>
      </div>

      <div className="mx-auto mt-6 max-w-content px-5 lg:px-8">
        <header className="grid gap-6 lg:grid-cols-[1.6fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow text-forest">{listing.type} · {listing.status}</p>
            <h1 className="display mt-2 text-4xl font-semibold sm:text-5xl">
              {listing.title}
            </h1>
            <p className="mt-2 flex items-center gap-1 text-stone">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              {listing.address}, {listing.city}
            </p>
          </div>
          <div className="lg:text-right">
            <p className="text-3xl font-semibold text-forest">{listing.price}</p>
            <p className="text-sm text-stone">{listing.area}</p>
          </div>
        </header>

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-soft">
            <Image
              src={listing.images[0]}
              alt={`${listing.title} main view`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            {listing.images.slice(1, 5).map((src, i) => (
              <div
                key={i}
                className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-soft"
              >
                <Image
                  src={src}
                  alt={`${listing.title} view ${i + 2}`}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <h2 className="display text-2xl font-semibold">About this home</h2>
            <p className="mt-4 leading-relaxed text-stone">{listing.description}</p>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {listing.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2 text-sm text-charcoal">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>
          </div>

          <aside className="h-fit rounded-lg border border-line bg-white p-6 shadow-soft">
            <h2 className="display text-xl font-semibold">Property facts</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between border-b border-line pb-2">
                <dt className="text-stone">Price</dt>
                <dd className="font-medium text-forest">{listing.price}</dd>
              </div>
              <div className="flex justify-between border-b border-line pb-2">
                <dt className="text-stone">Type</dt>
                <dd>{listing.type}</dd>
              </div>
              {listing.beds && (
                <div className="flex justify-between border-b border-line pb-2">
                  <dt className="text-stone">Bedrooms</dt>
                  <dd className="flex items-center gap-1">
                    <BedDouble className="h-4 w-4" aria-hidden="true" />
                    {listing.beds}
                  </dd>
                </div>
              )}
              {listing.baths && (
                <div className="flex justify-between border-b border-line pb-2">
                  <dt className="text-stone">Bathrooms</dt>
                  <dd className="flex items-center gap-1">
                    <Bath className="h-4 w-4" aria-hidden="true" />
                    {listing.baths}
                  </dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-stone">Area</dt>
                <dd className="flex items-center gap-1">
                  <Maximize className="h-4 w-4" aria-hidden="true" />
                  {listing.area}
                </dd>
              </div>
            </dl>

            <Link
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
                `Hi ${site.firstName}, I'm interested in ${listing.title} (${listing.address}).`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 block w-full rounded-lg bg-forest px-4 py-3 text-center text-sm font-medium text-cream transition-colors hover:bg-forest-dark"
            >
              Enquire about this home
            </Link>
            <a
              href={`tel:${site.phoneHref}`}
              className="mt-3 block w-full rounded-lg border border-line px-4 py-3 text-center text-sm font-medium text-charcoal hover:border-forest"
            >
              Call {site.phone}
            </a>
          </aside>
        </div>
      </div>
    </article>
  );
}
