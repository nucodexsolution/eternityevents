import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES, PORTFOLIO_PROJECTS } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Services | Eternity Events Nashik",
  description:
    "Explore wedding planning, wedding decoration, birthday parties, baby showers, corporate events, and Haldi & engagement styling in Nashik.",
};

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Share Your Idea",
    detail:
      "Initial consultation to explore your celebration vision, dates, and inspiration.",
  },
  {
    num: "02",
    title: "Discuss Requirements",
    detail:
      "Detailed alignment on venue options, decor themes, guest scale, and vendor needs.",
  },
  {
    num: "03",
    title: "Plan the Details",
    detail:
      "Curating mood boards, floral palettes, technical production, and event timelines.",
  },
  {
    num: "04",
    title: "Event-Day Coordination",
    detail:
      "Flawless on-site management from setup to teardown so you can celebrate freely.",
  },
];

const GENERAL_FAQS = [
  {
    q: "What types of events do you specialize in?",
    a: "We manage full-scale weddings, destination weddings, Haldi & Sangeet decor, milestone birthdays, baby showers (Dohale Jevan), and corporate galas.",
  },
  {
    q: "How early in advance should we book your services?",
    a: "We recommend booking 4 to 8 months ahead for weddings, and 4 to 6 weeks in advance for intimate celebrations.",
  },
  {
    q: "Do you handle vendor coordination and management?",
    a: "Yes. We coordinate venues, catering, photography, entertainment, audio-visuals, and hospitality under one cohesive schedule.",
  },
  {
    q: "Do you offer destination event planning services?",
    a: "Yes, beyond Nashik we plan celebrations in Igatpuri, Lonavala, Pune, Mumbai, Goa, Rajasthan, and select destination venues.",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="relative min-h-[60vh] flex items-center pt-20 overflow-hidden bg-charcoal">
        <Image
          src="/images/services-hero-banner.png"
          alt="Luxury wedding reception decor and floral stage by Eternity Events"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#1A1512]/90 via-[#1A1512]/65 to-[#1A1512]/25"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="max-w-2xl space-y-5">
            <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-gold font-semibold">
              <span className="w-8 h-px bg-gold" />
              Premium Event Management
            </span>
            <h1 className="font-editorial text-4xl sm:text-6xl text-[#FAF6F0] leading-tight">
              Event Planning for <br />
              <span className="text-gold italic">Every Occasion.</span>
            </h1>
            <p className="text-sm sm:text-base text-[#FAF6F0]/85 leading-relaxed">
              Turning your special moments into unforgettable celebrations
              through meticulous planning, bespoke decor, and seamless
              execution in Nashik and beyond.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="btn-gold inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider"
              >
                Book a Free Consultation
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Service Category Grid */}
      <section className="py-16 lg:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12">
            <span className="editorial-divider">Our Services</span>
            <h2 className="font-editorial text-4xl sm:text-5xl text-charcoal">
              Events for Every Occasion
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((svc) => (
              <Link
                key={svc.slug}
                href={`/services/${svc.slug}`}
                className="group bg-ivory-card border border-border-warm rounded-2xl overflow-hidden hover:border-gold hover:shadow-md transition-all flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={svc.image}
                    alt={svc.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <h3 className="font-editorial text-2xl text-charcoal group-hover:text-gold-dark transition-colors">
                      {svc.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">
                      {svc.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gold-dark">
                    Explore Service <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Process */}
      <section className="py-16 lg:py-20 bg-ivory-deep/60 border-y border-border-warm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12">
            <span className="editorial-divider">Our Planning Process</span>
            <h2 className="font-editorial text-4xl text-charcoal">
              How We Bring Your Vision to Life
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.num}
                className="bg-ivory-card border border-border-warm rounded-2xl p-6 space-y-2"
              >
                <span className="font-editorial text-3xl text-gold font-semibold">
                  {step.num}
                </span>
                <h3 className="font-editorial text-xl text-charcoal">
                  {step.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Portfolio Strip */}
      <section className="py-16 lg:py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-10">
            <span className="editorial-divider">Recent Celebrations</span>
            <h2 className="font-editorial text-4xl text-charcoal">
              A Glimpse of Our Craft
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {PORTFOLIO_PROJECTS.slice(0, 4).map((p) => (
              <Link
                key={p.id}
                href="/portfolio"
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden shadow-sm"
              >
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                <div className="absolute bottom-3 inset-x-3 text-white">
                  <span className="block text-[10px] uppercase tracking-wider text-gold font-semibold">
                    {p.category}
                  </span>
                  <span className="block text-sm font-editorial">{p.title}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQs */}
      <section className="py-16 bg-ivory-deep/60 border-t border-border-warm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-10">
            <span className="editorial-divider">Frequently Asked Questions</span>
            <h2 className="font-editorial text-4xl text-charcoal">
              What You Need to Know
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {GENERAL_FAQS.map((faq) => (
              <details
                key={faq.q}
                className="bg-ivory-card border border-border-warm rounded-2xl p-5 group"
              >
                <summary className="font-semibold text-sm text-charcoal cursor-pointer list-none flex items-center justify-between gap-2">
                  <span>{faq.q}</span>
                  <span className="text-gold-dark text-lg leading-none">+</span>
                </summary>
                <p className="text-sm text-muted mt-3 leading-relaxed">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CTA */}
      <section className="py-14 bg-ivory-deep border-t border-border-warm text-center">
        <div className="max-w-3xl mx-auto px-4 space-y-4">
          <span className="editorial-divider">Ready to Celebrate?</span>
          <h2 className="font-editorial text-3xl sm:text-4xl text-charcoal">
            Let’s Craft Your Unforgettable Event Together
          </h2>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              href="/contact"
              className="btn-gold inline-flex items-center gap-2 px-7 py-3 rounded-full text-xs font-semibold uppercase tracking-wider"
            >
              Book a Free Consultation <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/portfolio"
              className="btn-outline-gold px-7 py-3 rounded-full text-xs font-semibold uppercase tracking-wider"
            >
              Explore Portfolio
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
