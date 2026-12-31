"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";
import { BLOG_POSTS } from "@/data/siteData";

const BLOG_CATEGORIES = [
  "All Articles",
  "Wedding Planning",
  "Decor Ideas",
  "Birthday Celebrations",
  "Corporate Events",
  "Event Tips",
];

export default function BlogPage() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Articles");

  const featured = BLOG_POSTS[0];

  const filtered = BLOG_POSTS.filter((post) => {
    const matchesCat =
      selectedCategory === "All Articles" ||
      post.category === selectedCategory;
    const matchesQuery =
      !query.trim() ||
      post.title.toLowerCase().includes(query.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <>
      {/* Hero + Search */}
      <section className="pt-32 pb-12 bg-ivory text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-5">
          <span className="editorial-divider">Ideas &amp; Inspiration</span>
          <h1 className="font-editorial text-4xl sm:text-6xl text-charcoal leading-tight">
            Ideas, inspiration <br />
            <span className="italic text-gold-dark">&amp; event trends.</span>
          </h1>
          <p className="text-sm sm:text-base text-muted">
            Discover expert planning guides, decor ideas, and seasonal tips for
            unforgettable celebrations in Nashik.
          </p>

          <div className="max-w-md mx-auto relative pt-2">
            <Search className="w-4 h-4 text-muted absolute left-4 top-1/2 -translate-y-1/2 mt-1" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles, trends, venues, decor..."
              aria-label="Search blog articles"
              className="w-full pl-11 pr-4 py-3 rounded-full bg-ivory-card border border-border-warm text-sm text-charcoal focus:outline-none focus:border-gold"
            />
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="pb-14 bg-ivory">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-ivory-card border border-border-warm rounded-3xl overflow-hidden shadow-md grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6 relative min-h-[280px]">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-center space-y-4">
              <div className="flex items-center gap-3 text-xs">
                <span className="px-3 py-1 rounded-full bg-gold/20 text-gold-dark font-semibold uppercase tracking-wider">
                  Featured Article
                </span>
                <span className="text-muted">
                  {featured.date} · {featured.readTime}
                </span>
              </div>
              <h2 className="font-editorial text-3xl text-charcoal leading-snug">
                {featured.title}
              </h2>
              <p className="text-sm text-muted leading-relaxed">
                {featured.excerpt}
              </p>
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="btn-gold inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider"
                >
                  Plan With Our Team <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Chips + Article Grid */}
      <section className="pb-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-4">
            <span className="editorial-divider">Browse by Category</span>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {BLOG_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all ${
                      active
                        ? "bg-gold text-charcoal border-gold"
                        : "bg-ivory-card text-charcoal border-border-warm hover:border-gold"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((post) => (
              <article
                key={post.slug}
                className="bg-ivory-card border border-border-warm rounded-2xl overflow-hidden hover:border-gold hover:shadow-md transition-all flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <span className="text-[11px] uppercase tracking-wider text-gold-dark font-semibold">
                      {post.category} · {post.date}
                    </span>
                    <h3 className="font-editorial text-2xl text-charcoal leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-charcoal hover:text-gold-dark"
                  >
                    Discuss This Idea <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
