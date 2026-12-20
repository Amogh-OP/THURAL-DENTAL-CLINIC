import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[65vh] items-center justify-center bg-ivory px-5 py-24">
      <div className="max-w-md text-center">
        <p className="eyebrow">Page Not Found</p>
        <h1 className="mt-4 font-display text-6xl font-medium text-navy">
          404
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-slate-ink">
          The page you are looking for could not be found. Return to the home
          page to explore our orthodontic and dental care in Varanasi.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-medium text-ivory transition-colors hover:bg-navy-soft"
        >
          <ArrowLeft className="h-4 w-4 text-champagne" />
          Return Home
        </Link>
      </div>
    </section>
  );
}
