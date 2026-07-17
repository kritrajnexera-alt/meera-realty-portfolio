import { listings } from "@/data/listings";

export default function sitemap() {
  const base = "https://meerakapoor.in";
  const propertyRoutes = listings.map((l) => ({
    url: `${base}/property/${l.slug}`,
    lastModified: new Date(),
  }));
  return [
    { url: base, lastModified: new Date() },
    ...propertyRoutes,
  ];
}
