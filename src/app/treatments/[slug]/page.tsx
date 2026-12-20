import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { clinicConfig, getTreatmentBySlug } from "@/config/clinic";
import { BracesArtwork } from "@/components/ui/BracesArtwork";
import { FaqAccordion } from "@/components/sections/FaqSection";
import { TreatmentCta } from "@/components/treatments/TreatmentCta";
import { Reveal } from "@/components/motion/Reveal";

interface TreatmentPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return clinicConfig.treatments.map((treatment) => ({
    slug: treatment.slug,
  }));
}

export async function generateMetadata({
  params,
}: TreatmentPageProps): Promise<Metadata> {
  const { slug } = await params;
  const treatment = getTreatmentBySlug(slug);
  if (!treatment) {
    return { title: "Treatment Not Found" };
  }

  return {
    title: { absolute: treatment.seo.title },
    description: treatment.seo.description,
    keywords: treatment.seo.keywords,
    alternates: {
      canonical: `/treatments/${treatment.slug}`,
    },
    openGraph: {
      title: treatment.seo.title,
      description: treatment.seo.description,
      url: `${clinicConfig.siteUrl}/treatments/${treatment.slug}`,
      images: [
        {
          url: treatment.image,
          width: 1200,
          height: 900,
          alt: treatment.imageAlt,
        },
      ],
    },
  };
}

export default async function TreatmentDetailPage({
  params,
}: TreatmentPageProps) {
  const { slug } = await params;
  const treatment = getTreatmentBySlug(slug);

  if (!treatment) {
    notFound();
  }

  const otherTreatments = clinicConfig.treatments.filter(
    (item) => item.slug !== treatment.slug
  );

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: clinicConfig.siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Treatments",
        item: `${clinicConfig.siteUrl}/#treatments`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: treatment.title,
        item: `${clinicConfig.siteUrl}/treatments/${treatment.slug}`,
      },
    ],
  };

  return (
    <article className="bg-ivory">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Treatment Hero */}
      <section className="ivory-grain border-b border-navy/8 pb-16 pt-10 sm:pb-20 sm:pt-12 lg:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Link
            href="/#treatments"
            className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-navy/70 transition-colors hover:text-teal"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
            All Treatments
          </Link>

          <div className="mt-8 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-champagne/45 bg-surface/85 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-navy">
                <span className="text-teal">{treatment.number}</span>
                <span className="h-2.5 w-px bg-navy/15" aria-hidden="true" />
                <span>{treatment.eyebrow}</span>
              </div>

              <h1 className="mt-6 font-display text-[3rem] font-medium leading-[1.04] tracking-[-0.02em] text-navy sm:text-[4rem]">
                {treatment.title}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-[1.8] text-slate-ink sm:text-[1.06rem]">
                {treatment.summary}
              </p>

              <div className="mt-8">
                <TreatmentCta treatmentTitle={treatment.title} />
              </div>

              <div className="mt-8 inline-flex items-start gap-2.5 text-xs leading-relaxed text-navy/65">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                <span>
                  Suitability for {treatment.title.toLowerCase()} is assessed
                  individually during a consultation with{" "}
                  {clinicConfig.doctor.name} in {clinicConfig.brand.city}.
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-xl">
                <div
                  className="pointer-events-none absolute -right-3 -top-3 bottom-4 left-4 rounded-[2rem] border border-champagne/40"
                  aria-hidden="true"
                />
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.85rem] border border-white/80 bg-ivory-deep shadow-[var(--shadow-editorial)]">
                  {treatment.isEditorialGraphic ? (
                    <BracesArtwork />
                  ) : (
                    <Image
                      src={treatment.image}
                      alt={treatment.imageAlt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover object-center"
                    />
                  )}
                </div>
                <p className="mt-3 text-right text-[11px] font-medium uppercase tracking-[0.16em] text-navy/55">
                  {treatment.heroCaption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Consultation Points */}
      <section className="border-b border-navy/8 bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <p className="eyebrow">Overview</p>
              <h2 className="mt-3 font-display text-[2.2rem] font-medium leading-tight text-navy sm:text-[2.8rem]">
                Understanding {treatment.title}
              </h2>
              <div className="mt-6 space-y-5 text-[0.98rem] leading-[1.85] text-slate-ink">
                {treatment.overview.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5">
              <div className="rounded-[1.8rem] border border-navy/10 bg-ivory p-7 sm:p-8">
                <p className="eyebrow">During Your Consultation</p>
                <h3 className="mt-2 font-display text-2xl font-medium text-navy">
                  What We Review Together
                </h3>
                <ul className="mt-6 space-y-4">
                  {treatment.consultationPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-relaxed text-navy/85"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Key Considerations */}
          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
            {treatment.considerations.map((item, idx) => (
              <Reveal
                key={item.title}
                delay={idx * 0.06}
                className="rounded-2xl border border-navy/10 bg-ivory/70 p-6 sm:p-7"
              >
                <span className="text-xs font-semibold tracking-[0.18em] text-teal">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-display text-[1.55rem] font-medium text-navy">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.75] text-slate-ink">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Common Questions */}
      <section className="bg-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <p className="eyebrow">Common Questions</p>
              <h2 className="mt-3 font-display text-[2.2rem] font-medium leading-tight text-navy sm:text-[2.7rem]">
                Questions About{" "}
                <span className="italic font-normal text-teal">
                  {treatment.title}
                </span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-ink">
                For timelines, fees, and individualized clinical guidance,
                please reach out to arrange an in-person consultation.
              </p>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-8">
              <FaqAccordion
                items={treatment.faqs}
                idPrefix={`treatment-${treatment.slug}`}
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Dark Navy Consultation Banner */}
      <section className="bg-ivory pb-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="overflow-hidden rounded-[2rem] bg-navy p-8 text-ivory shadow-[var(--shadow-editorial)] sm:p-12 lg:flex lg:items-center lg:justify-between lg:gap-12">
            <div className="max-w-xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-champagne">
                Request A Consultation
              </p>
              <h2 className="mt-3 font-display text-[2.2rem] font-medium leading-tight sm:text-[2.8rem]">
                Ready to discuss {treatment.title.toLowerCase()}?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ivory/75">
                Connect directly with {clinicConfig.brand.clinicName} in{" "}
                {clinicConfig.brand.city} to request an available appointment
                window. Appointments are confirmed directly by the clinic.
              </p>
            </div>
            <div className="mt-7 shrink-0 lg:mt-0">
              <TreatmentCta
                treatmentTitle={treatment.title}
                variant="banner"
              />
            </div>
          </Reveal>

          {/* Other Treatments */}
          <div className="mt-16 border-t border-navy/10 pt-12">
            <p className="eyebrow">Explore Other Treatments</p>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {otherTreatments.map((item) => (
                <Link
                  key={item.slug}
                  href={`/treatments/${item.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-navy/10 bg-surface p-6 transition-all hover:-translate-y-1 hover:border-champagne/60 hover:shadow-[var(--shadow-card)]"
                >
                  <div>
                    <span className="text-[11px] font-semibold tracking-[0.18em] text-teal">
                      {item.number} · {item.eyebrow.toUpperCase()}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-medium text-navy transition-colors group-hover:text-teal">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-ink">
                      {item.cardDescription}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-navy transition-colors group-hover:text-teal">
                    Learn More
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
