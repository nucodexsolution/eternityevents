import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Sparkles,
  Clock,
  HeartHandshake,
} from "lucide-react";
import { SITE_INFO } from "@/data/siteData";

export const metadata: Metadata = {
  title: "About Us | Eternity Events Nashik",
  description:
    "Discover the story, philosophy, and dedicated planning approach behind Eternity Events in Nashik.",
};

const PRINCIPLES = [
  {
    icon: <Compass className="w-6 h-6 text-gold-dark" />,
    title: "Thoughtful Planning",
    description:
      "Clear timelines, structured vendor coordination, and stress-free orchestration from your first consultation.",
  },
  {
    icon: <Sparkles className="w-6 h-6 text-gold-dark" />,
    title: "Creative Styling",
    description:
      "Exquisite fresh florals, warm ambient lighting, and custom-designed environments tailored to your venue.",
  },
  {
    icon: <Clock className="w-6 h-6 text-gold-dark" />,
    title: "Dependable Coordination",
    description:
      "Dedicated on-site event managers ensuring every ritual, cue, and guest experience unfolds effortlessly.",
  },
  {
    icon: <HeartHandshake className="w-6 h-6 text-gold-dark" />,
    title: "Personal Attention",
    description:
      "A warm, hands-on team that treats your milestone celebration with the care it deserves.",
  },
];

export default function AboutUsPage() {
  return (
    <>
      {/* 1. Page Hero */}
      <section className="relative min-h-[60vh] flex items-center pt-20 overflow-hidden bg-charcoal">
        <Image
          src="/images/about-team-planning.png"
          alt="Eternity Events planning team reviewing wedding venue layouts and floral samples"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#1A1512]/90 via-[#1A1512]/65 to-[#1A1512]/40"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-5">
          <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-gold font-semibold">
            <span className="w-6 h-px bg-gold" />
            About Eternity Events
            <span className="w-6 h-px bg-gold" />
          </span>
          <h1 className="font-editorial text-4xl sm:text-6xl text-[#FAF6F0] leading-tight">
            Celebrations,{" "}
            <span className="italic text-gold">
              thoughtfully brought to life.
            </span>
          </h1>
          <p className="text-sm sm:text-base text-[#FAF6F0]/85 max-w-2xl mx-auto leading-relaxed">
            We believe every event tells a story. From intimate family
            gatherings to grand weddings across Nashik and destination venues,
            we craft moments that linger in memory forever.
          </p>
        </div>
      </section>

      {/* 2. Brand Story */}
      <section className="py-16 lg:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 relative aspect-[4/3] rounded-3xl overflow-hidden shadow-lg border border-border-warm">
              <Image
                src="/images/home-hero-banner.png"
                alt="Floral wedding mandap crafted by Eternity Events"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-7 space-y-5">
              <span className="editorial-divider">Our Story</span>
              <h2 className="font-editorial text-4xl sm:text-5xl text-charcoal leading-tight">
                From Vision to Unforgettable Reality
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                Established around {SITE_INFO.established} in Nashik, Eternity
                Events was founded with a simple purpose: to let families and
                hosts truly enjoy their celebrations while we handle every
                creative and logistical detail behind the scenes.
              </p>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                What began as a passion for thoughtful styling has grown into
                one of Nashik’s trusted event management and decor production
                teams—serving weddings, milestone birthdays, baby showers, and
                corporate galas across Nashik, Igatpuri, Lonavala, Pune, Mumbai,
                and destination getaways.
              </p>
              <p className="font-editorial italic text-xl text-gold-dark">
                “Crafted with love, executed with perfection.”
              </p>

              <div className="pt-4 grid grid-cols-3 gap-6 border-t border-border-warm">
                <div>
                  <span className="block font-editorial text-3xl sm:text-4xl text-charcoal">
                    2017
                  </span>
                  <span className="text-xs text-muted">
                    Serving Nashik Since
                  </span>
                </div>
                <div>
                  <span className="block font-editorial text-3xl sm:text-4xl text-charcoal">
                    4.9 ★
                  </span>
                  <span className="text-xs text-muted">
                    200+ Google Reviews
                  </span>
                </div>
                <div>
                  <span className="block font-editorial text-3xl sm:text-4xl text-charcoal">
                    100%
                  </span>
                  <span className="text-xs text-muted">Bespoke Designs</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Philosophy / Approach */}
      <section className="py-16 lg:py-24 bg-ivory-deep/60 border-y border-border-warm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12">
            <span className="editorial-divider">Our Approach</span>
            <h2 className="font-editorial text-4xl sm:text-5xl text-charcoal">
              Built on Care, Created with Artistry
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRINCIPLES.map((item) => (
              <div
                key={item.title}
                className="bg-ivory-card border border-border-warm rounded-2xl p-7 text-center space-y-3 hover:border-gold transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-ivory-deep border border-border-warm flex items-center justify-center mx-auto">
                  {item.icon}
                </div>
                <h3 className="font-editorial text-2xl text-charcoal">
                  {item.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Behind the Scenes */}
      <section className="py-16 lg:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12">
            <span className="editorial-divider">Behind the Scenes</span>
            <h2 className="font-editorial text-4xl sm:text-5xl text-charcoal">
              Where the Magic Happens
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                src: "/images/about-team-planning.png",
                caption: "Venue layout & floral swatch consultations",
              },
              {
                src: "/images/about-section-image.png",
                caption: "Curating warm candlelight & centerpiece details",
              },
              {
                src: "/images/portfolio-reception-tablescape.png",
                caption: "Final tablescape styling before guest arrival",
              },
            ].map((item) => (
              <div key={item.caption} className="space-y-3">
                <div className="relative aspect-[3/2] rounded-2xl overflow-hidden border border-border-warm">
                  <Image
                    src={item.src}
                    alt={item.caption}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <p className="text-xs text-muted text-center">{item.caption}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA Banner */}
      <section className="py-16 bg-charcoal text-[#FAF6F0] text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-5">
          <span className="text-xs uppercase tracking-[0.22em] text-gold font-semibold">
            Begin Your Journey
          </span>
          <h2 className="font-editorial text-4xl sm:text-5xl">
            Tell us what you’re celebrating.
          </h2>
          <p className="text-sm text-[#FAF6F0]/75">
            Let’s turn your vision into an extraordinary celebration. Schedule
            a private consultation with our Nashik planning team.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="btn-gold inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider"
            >
              Plan Your Event
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
