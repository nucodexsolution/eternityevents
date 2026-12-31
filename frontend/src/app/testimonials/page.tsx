"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, ArrowRight, Quote, Play } from "lucide-react";
import {
  CLIENT_REVIEW_REELS,
  ReelItem,
  SITE_INFO,
  TESTIMONIALS,
} from "@/data/siteData";
import ReelModal from "@/components/ReelModal";

export default function TestimonialsPage() {
  const featured = TESTIMONIALS[0];
  const others = TESTIMONIALS.slice(1);
  const [activeReel, setActiveReel] = useState<ReelItem | null>(null);

  return (
    <>
      {/* Intro */}
      <section className="pt-32 pb-12 bg-ivory text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-4">
          <span className="editorial-divider">What Our Clients Say</span>
          <h1 className="font-editorial text-4xl sm:text-6xl text-charcoal">
            Kind words from{" "}
            <span className="italic text-gold-dark">our clients.</span>
          </h1>
          <p className="text-sm sm:text-base text-muted">
            Real stories and heartfelt memories from couples, families, and
            corporate teams who trusted us with their special moments.
          </p>
        </div>
      </section>

      {/* Featured Story */}
      <section className="pb-12 bg-ivory">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-ivory-card border border-border-warm rounded-3xl overflow-hidden shadow-md grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 relative min-h-[280px]">
              <Image
                src="/images/home-hero-banner.png"
                alt="Luxury floral wedding celebration by Eternity Events"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-charcoal/80 text-gold text-[10px] uppercase tracking-widest font-semibold">
                Featured Story
              </span>
            </div>

            <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-center space-y-5">
              <Quote className="w-8 h-8 text-gold/70" />
              <blockquote className="font-editorial text-2xl sm:text-3xl text-charcoal leading-snug italic">
                “{featured.quote}”
              </blockquote>
              <div>
                <p className="text-sm font-semibold text-charcoal">
                  {featured.author}
                </p>
                <p className="text-xs text-muted">{featured.event}</p>
              </div>
              <div>
                <Link
                  href="/portfolio"
                  className="btn-outline-gold inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider"
                >
                  View Our Portfolio <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Review Video Reels */}
      <section className="pb-14 bg-ivory">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-2">
            <span className="editorial-divider">Video Testimonials</span>
            <h2 className="font-editorial text-3xl sm:text-4xl text-charcoal">
              Hear Directly From Our Families
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {CLIENT_REVIEW_REELS.map((reel) => (
              <button
                key={reel.id}
                type="button"
                onClick={() => setActiveReel(reel)}
                className="group relative aspect-[9/16] max-h-[440px] w-full mx-auto rounded-2xl overflow-hidden bg-charcoal shadow-md text-left focus:outline-none focus:ring-2 focus:ring-gold"
                aria-label={`Play ${reel.title}`}
              >
                <Image
                  src={reel.thumbnail}
                  alt={reel.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-14 h-14 rounded-full bg-white/25 backdrop-blur-md border border-white/60 flex items-center justify-center text-white group-hover:bg-gold group-hover:text-charcoal group-hover:border-gold transition-all">
                    <Play className="w-6 h-6 fill-current ml-0.5" />
                  </span>
                </div>
                <div className="absolute bottom-4 inset-x-4 text-white">
                  <span className="block text-[10px] uppercase tracking-wider text-gold font-semibold">
                    Client Review Reel
                  </span>
                  <span className="block font-editorial text-xl">
                    {reel.title}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Rotating Reviews Carousel (Right to Left) */}
      <section className="pb-14 bg-ivory overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 text-center">
          <span className="editorial-divider">Client Reviews</span>
        </div>

        <div className="relative marquee-wrapper overflow-hidden py-2">
          {/* Soft left/right fade masks */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-[#FAF6F0] to-transparent z-10"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-[#FAF6F0] to-transparent z-10"
            aria-hidden="true"
          />

          <div className="animate-marquee-rtl gap-6">
            {[...others, ...others].map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="w-[320px] sm:w-[370px] shrink-0 bg-ivory-card border border-border-warm rounded-2xl p-6 flex flex-col justify-between gap-5 shadow-xs hover:border-gold transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-1 text-gold">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-charcoal-soft leading-relaxed">
                    “{item.quote}”
                  </p>
                </div>

                <div className="pt-4 border-t border-border-warm flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-charcoal">
                      {item.author}
                    </p>
                    <p className="text-xs text-muted">{item.event}</p>
                  </div>
                  <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-ivory-deep text-muted">
                    {item.source}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Overall Rating Summary */}
      <section className="pb-16 bg-ivory">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-ivory-card border border-border-warm rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center md:text-left">
              <span className="text-xs uppercase tracking-widest text-muted font-semibold">
                Overall Rating
              </span>
              <div className="flex items-center justify-center md:justify-start gap-3">
                <span className="font-editorial text-4xl text-charcoal font-semibold">
                  {SITE_INFO.rating.score} out of {SITE_INFO.rating.scale}
                </span>
                <div className="flex text-gold">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-xs text-muted">{SITE_INFO.rating.summary}</p>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              <span className="px-4 py-2.5 rounded-xl bg-ivory-deep border border-border-warm text-xs font-semibold text-charcoal">
                Google Reviews · 4.9/5
              </span>
              <a
                href={SITE_INFO.socials.weddingwire}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-ivory-deep border border-border-warm text-xs font-semibold text-charcoal hover:border-gold transition-colors"
              >
                WeddingWire Verified →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-charcoal text-[#FAF6F0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-editorial text-3xl sm:text-4xl">
              Ready to Create Your Own Unforgettable Celebration?
            </h2>
            <p className="text-sm text-[#FAF6F0]/75 mt-1">
              Let us bring your vision to life with passion, elegance, and
              flawless execution.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/contact"
              className="btn-gold inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider"
            >
              Plan Your Event <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/portfolio"
              className="btn-outline-light px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider"
            >
              Browse Portfolio
            </Link>
          </div>
        </div>
      </section>

      <ReelModal
        isOpen={Boolean(activeReel)}
        onClose={() => setActiveReel(null)}
        title={activeReel?.title || ""}
        url={activeReel?.url || SITE_INFO.socials.instagram}
        platform={activeReel?.platform || "instagram"}
        embedUrl={activeReel?.embed_url}
      />
    </>
  );
}
