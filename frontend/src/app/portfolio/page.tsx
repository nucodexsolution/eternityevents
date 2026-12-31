"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, X, ChevronLeft, ChevronRight } from "lucide-react";
import { PORTFOLIO_PROJECTS, PortfolioProject } from "@/data/siteData";

const CATEGORIES = [
  "All",
  "Weddings",
  "Wedding Decor",
  "Haldi & Mehendi",
  "Birthdays",
  "Baby Showers",
  "Corporate",
] as const;

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [spotlight, setSpotlight] = useState<PortfolioProject | null>(
    PORTFOLIO_PROJECTS[0]
  );
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const filtered =
    selectedCategory === "All"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === selectedCategory);

  const openSpotlight = (project: PortfolioProject) => {
    setSpotlight(project);
    setActiveImageIdx(0);
  };

  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-12 bg-ivory text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-4">
          <span className="editorial-divider">Our Portfolio</span>
          <h1 className="font-editorial text-4xl sm:text-6xl text-charcoal">
            A Gallery of{" "}
            <span className="italic text-gold-dark">Beautiful Moments.</span>
          </h1>
          <p className="text-sm sm:text-base text-muted max-w-2xl mx-auto">
            Explore our event setups, floral mandaps, reception tablescapes, and
            corporate galas crafted across Nashik and destination venues.
          </p>

          {/* Filter Chips */}
          <div
            className="flex flex-wrap items-center justify-center gap-2 pt-4"
            role="tablist"
            aria-label="Filter portfolio by category"
          >
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
                    active
                      ? "bg-gold text-charcoal border-gold shadow-sm"
                      : "bg-ivory-card text-charcoal border-border-warm hover:border-gold"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="pb-16 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="bg-ivory-card border border-border-warm rounded-2xl p-12 text-center space-y-3">
              <p className="font-editorial text-2xl text-charcoal">
                More {selectedCategory} projects coming soon
              </p>
              <p className="text-sm text-muted">
                Contact our team to view private lookbooks for this category.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => openSpotlight(project)}
                  className="group bg-ivory-card border border-border-warm rounded-2xl overflow-hidden text-left hover:border-gold hover:shadow-md transition-all"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 flex items-center justify-between gap-3">
                    <div>
                      <h2 className="font-editorial text-xl text-charcoal group-hover:text-gold-dark transition-colors">
                        {project.title}
                      </h2>
                      <p className="text-xs text-muted mt-0.5">
                        {project.venue} · {project.category}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-gold-dark shrink-0" />
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Project Spotlight */}
      {spotlight && (
        <section className="pb-16 bg-ivory">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="font-editorial text-2xl text-center text-charcoal mb-6">
              Featured Project Spotlight
            </p>
            <div className="bg-ivory-card border border-border-warm rounded-3xl p-6 sm:p-8 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative">
              <button
                type="button"
                onClick={() => setSpotlight(null)}
                aria-label="Close spotlight"
                className="absolute top-4 right-4 p-2 rounded-full text-muted hover:text-charcoal hover:bg-ivory-deep"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="lg:col-span-6 relative aspect-[4/3] rounded-2xl overflow-hidden bg-charcoal">
                <Image
                  src={
                    spotlight.gallery[activeImageIdx] || spotlight.image
                  }
                  alt={spotlight.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
                {spotlight.gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous photo"
                      onClick={() =>
                        setActiveImageIdx((prev) =>
                          prev === 0
                            ? spotlight.gallery.length - 1
                            : prev - 1
                        )
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-gold hover:text-charcoal"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next photo"
                      onClick={() =>
                        setActiveImageIdx((prev) =>
                          (prev + 1) % spotlight.gallery.length
                        )
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-gold hover:text-charcoal"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="lg:col-span-6 space-y-4">
                <h3 className="font-editorial text-3xl text-charcoal">
                  {spotlight.title}
                </h3>
                <p className="text-xs uppercase tracking-wider text-gold-dark font-semibold">
                  {spotlight.category} · {spotlight.guests} · {spotlight.venue}
                </p>
                <p className="text-sm text-muted leading-relaxed">
                  {spotlight.summary}
                </p>

                <div className="grid grid-cols-4 gap-2 pt-2">
                  {spotlight.gallery.map((img, idx) => (
                    <button
                      key={`${img}-${idx}`}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      className={`relative aspect-[4/3] rounded-lg overflow-hidden border-2 ${
                        activeImageIdx === idx
                          ? "border-gold"
                          : "border-transparent opacity-75 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`${spotlight.title} view ${idx + 1}`}
                        fill
                        sizes="120px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-14 bg-ivory-deep border-t border-border-warm text-center">
        <div className="max-w-3xl mx-auto px-4 space-y-4">
          <span className="editorial-divider">Let’s Plan Yours</span>
          <h2 className="font-editorial text-3xl sm:text-4xl text-charcoal">
            Planning a Special Celebration?
          </h2>
          <p className="text-sm text-muted">
            Let’s craft an unforgettable event tailored to your unique vision.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="btn-gold inline-flex items-center gap-2 px-7 py-3 rounded-full text-xs font-semibold uppercase tracking-wider"
            >
              Enquire About an Event <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
