import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Star, Phone, Mail } from "lucide-react";
import {
  PORTFOLIO_PROJECTS,
  SERVICES,
  SITE_INFO,
} from "@/data/siteData";
import EnquiryForm from "@/components/EnquiryForm";

export async function generateStaticParams() {
  return SERVICES.map((svc) => ({ slug: svc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: service.seoTitle,
    description: service.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const relatedServices = SERVICES.filter((s) => s.slug !== slug).slice(0, 4);

  return (
    <>
      {/* 1. Service-specific Hero */}
      <section className="pt-28 pb-16 bg-ivory border-b border-border-warm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="text-xs text-muted mb-6 flex items-center gap-2"
          >
            <Link href="/" className="hover:text-gold-dark">
              Home
            </Link>
            <span>/</span>
            <Link href="/services" className="hover:text-gold-dark">
              Services
            </Link>
            <span>/</span>
            <span className="text-charcoal font-medium">{service.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs uppercase tracking-[0.22em] text-gold-dark font-semibold">
                Event Management in Nashik
              </span>
              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl text-charcoal leading-[1.08]">
                {service.heroHeading}
              </h1>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                {service.description}
              </p>

              <div className="flex items-center gap-2 text-xs text-charcoal pt-1">
                <div className="flex text-gold">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="font-semibold">
                  {SITE_INFO.rating.score}/{SITE_INFO.rating.scale}
                </span>
                <span className="text-muted">
                  · {SITE_INFO.rating.summary}
                </span>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#service-enquiry"
                  className="btn-gold inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider"
                >
                  Plan Your Event <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href="/portfolio"
                  className="btn-outline-gold px-6 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider"
                >
                  View Our Work
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-border-warm">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Capabilities */}
      <section className="py-16 lg:py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12">
            <span className="editorial-divider">Our Capabilities</span>
            <h2 className="font-editorial text-4xl text-charcoal">
              Comprehensive {service.title} Services
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.capabilities.map((cap) => (
              <div
                key={cap.title}
                className="bg-ivory-card border border-border-warm rounded-2xl p-6 flex items-start gap-4"
              >
                <span className="w-9 h-9 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-4 h-4 text-gold-dark" />
                </span>
                <div>
                  <h3 className="font-editorial text-2xl text-charcoal mb-1">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {cap.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Relevant Work */}
      <section className="py-16 bg-ivory-deep/60 border-y border-border-warm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-10">
            <span className="editorial-divider">Real Celebrations in Nashik</span>
            <h2 className="font-editorial text-4xl text-charcoal">
              A Gallery of Beautiful Celebrations
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {PORTFOLIO_PROJECTS.slice(0, 3).map((proj) => (
              <Link
                key={proj.id}
                href="/portfolio"
                className="group bg-ivory-card border border-border-warm rounded-2xl overflow-hidden hover:border-gold transition-all"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={proj.image}
                    alt={proj.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-editorial text-xl text-charcoal group-hover:text-gold-dark">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-muted mt-1">{proj.venue}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FAQs & Related Services */}
      <section className="py-16 bg-ivory">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <div className="text-center space-y-2 mb-8">
              <span className="editorial-divider">FAQs</span>
              <h2 className="font-editorial text-3xl sm:text-4xl text-charcoal">
                Questions Answered
              </h2>
            </div>
            <div className="space-y-3">
              {service.faqs.map((faq) => (
                <details
                  key={faq.q}
                  className="bg-ivory-card border border-border-warm rounded-2xl p-5"
                >
                  <summary className="font-semibold text-sm text-charcoal cursor-pointer list-none flex items-center justify-between gap-2">
                    <span>{faq.q}</span>
                    <span className="text-gold-dark text-lg">+</span>
                  </summary>
                  <p className="text-sm text-muted mt-3 leading-relaxed">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>

          <div className="pt-4">
            <p className="text-xs uppercase tracking-[0.2em] text-gold-dark font-semibold text-center mb-4">
              Related Services
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="bg-ivory-card border border-border-warm rounded-xl p-4 text-center text-sm font-medium text-charcoal hover:border-gold hover:text-gold-dark transition-colors"
                >
                  {rel.shortTitle}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Embedded Enquiry Section */}
      <section
        id="service-enquiry"
        className="py-16 lg:py-20 bg-ivory-deep border-t border-border-warm"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-ivory-card border border-border-warm rounded-3xl p-8 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs uppercase tracking-[0.2em] text-gold-dark font-semibold">
                Start Planning
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl text-charcoal">
                Let’s Plan Your {service.shortTitle}
              </h2>
              <p className="text-sm text-muted leading-relaxed">
                Fill out the form to schedule a complimentary consultation with
                our Nashik planning team.
              </p>
              <div className="space-y-2.5 pt-2 text-sm text-charcoal">
                <a
                  href={`tel:${SITE_INFO.primaryPhone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-2.5 hover:text-gold-dark"
                >
                  <Phone className="w-4 h-4 text-gold-dark" />
                  {SITE_INFO.primaryPhone}
                </a>
                <a
                  href={`mailto:${SITE_INFO.primaryEmail}`}
                  className="flex items-center gap-2.5 hover:text-gold-dark"
                >
                  <Mail className="w-4 h-4 text-gold-dark" />
                  {SITE_INFO.primaryEmail}
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm
                defaultEventType={service.title}
                sourcePage={`/services/${service.slug}`}
                compact={true}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
