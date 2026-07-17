import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-cream px-5">
      <div className="text-center">
        <p className="eyebrow text-forest">404</p>
        <h1 className="display mt-3 text-4xl font-semibold sm:text-5xl">
          This page isn&apos;t on the market
        </h1>
        <p className="mt-4 text-stone">
          The listing or page you were looking for has moved.
        </p>
        <Link
          href="/"
          className="mt-8 inline-block rounded-lg bg-forest px-6 py-3 text-sm font-medium text-cream transition-colors hover:bg-forest-dark"
        >
          Back home
        </Link>
      </div>
    </section>
  );
}
