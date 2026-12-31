"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Play, ArrowRight } from "lucide-react";
import {
  InstagramIcon,
  YoutubeIcon,
  FacebookIcon,
} from "@/components/SocialIcons";
import {
  API_BASE_URL,
  DEFAULT_FEATURED_VIDEO,
  DEFAULT_REELS,
  FeaturedVideo,
  ReelItem,
  SITE_INFO,
} from "@/data/siteData";
import ReelModal from "@/components/ReelModal";

const REEL_CATEGORIES = [
  "All",
  "Wedding Film",
  "Event Decor",
  "Haldi & Sangeet",
  "Behind the Scenes",
  "Client Reviews",
];

export default function ReelsPage() {
  const [featuredVideo, setFeaturedVideo] = useState<FeaturedVideo>(
    DEFAULT_FEATURED_VIDEO
  );
  const [reels, setReels] = useState<ReelItem[]>(DEFAULT_REELS);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [modalTarget, setModalTarget] = useState<{
    title: string;
    url: string;
    platform: "instagram" | "youtube";
    embedUrl?: string;
  } | null>(null);

  useEffect(() => {
    let active = true;
    fetch(`${API_BASE_URL}/api/reels`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        if (data.featured_video) setFeaturedVideo(data.featured_video);
        if (data.reels?.length) setReels(data.reels);
      })
      .catch(() => {
        // Fallback to local link-driven config
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredReels =
    selectedCategory === "All"
      ? reels
      : reels.filter(
          (r) => r.category.toLowerCase() === selectedCategory.toLowerCase()
        );

  return (
    <>
      {/* Intro */}
      <section className="pt-32 pb-10 bg-ivory text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-4">
          <span className="editorial-divider">Reels &amp; Videos</span>
          <h1 className="font-editorial text-4xl sm:text-6xl text-charcoal">
            Experience the Magic
          </h1>
          <p className="text-sm sm:text-base text-muted">
            Step inside our world of celebrations through cinematic event
            highlights, wedding films, and candid behind-the-scenes moments.
          </p>
        </div>
      </section>

      {/* Featured Highlight Video (Poster + Click-to-play) */}
      <section className="pb-12 bg-ivory">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <button
            type="button"
            onClick={() =>
              setModalTarget({
                title: featuredVideo.title,
                url: featuredVideo.url,
                platform: featuredVideo.platform,
                embedUrl: featuredVideo.embed_url,
              })
            }
            className="group relative w-full aspect-video rounded-3xl overflow-hidden bg-charcoal shadow-xl border border-border-warm text-left block focus:outline-none focus:ring-2 focus:ring-gold"
            aria-label={`Play ${featuredVideo.title}`}
          >
            <Image
              src={featuredVideo.poster}
              alt={featuredVideo.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="w-20 h-20 rounded-full bg-white/25 backdrop-blur-md border border-white/60 flex items-center justify-center text-white group-hover:bg-gold group-hover:text-charcoal group-hover:border-gold transition-all shadow-lg">
                <Play className="w-8 h-8 fill-current ml-1" />
              </span>
            </div>
            <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
              <span className="text-xs uppercase tracking-widest text-gold font-semibold">
                Featured Highlight
              </span>
              <h2 className="font-editorial text-2xl sm:text-3xl">
                {featuredVideo.title}
              </h2>
              <span className="inline-block px-2.5 py-0.5 rounded bg-black/50 text-xs">
                {featuredVideo.duration}
              </span>
            </div>
          </button>
        </div>
      </section>

      {/* Filters + Vertical Reels Grid */}
      <section className="pb-16 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {REEL_CATEGORIES.map((cat) => {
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

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {filteredReels.map((reel) => (
              <button
                key={reel.id}
                type="button"
                onClick={() =>
                  setModalTarget({
                    title: reel.title,
                    url: reel.url,
                    platform: reel.platform,
                    embedUrl: reel.embed_url,
                  })
                }
                className="group relative aspect-[9/16] rounded-2xl overflow-hidden bg-charcoal shadow-md text-left focus:outline-none focus:ring-2 focus:ring-gold"
              >
                <Image
                  src={reel.thumbnail}
                  alt={reel.title}
                  fill
                  sizes="(max-width: 768px) 48vw, 23vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-12 h-12 rounded-full bg-white/25 backdrop-blur-md border border-white/50 flex items-center justify-center text-white group-hover:bg-gold group-hover:text-charcoal group-hover:border-gold transition-all">
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  </span>
                </div>
                <div className="absolute bottom-4 inset-x-4 text-white">
                  <span className="block text-[10px] uppercase tracking-wider text-gold font-semibold">
                    {reel.category} · {reel.duration}
                  </span>
                  <span className="block font-editorial text-lg leading-snug">
                    {reel.title}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Social Follow Strip + CTA */}
      <section className="py-10 bg-ivory-deep border-t border-border-warm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="text-sm text-charcoal font-medium">
              Follow Us{" "}
              <span className="text-gold-dark font-semibold">
                {SITE_INFO.socials.instagramHandle}
              </span>
            </span>
            <div className="flex items-center gap-2">
              <a
                href={SITE_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-2 rounded-full bg-ivory-card border border-border-warm text-charcoal hover:border-gold"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={SITE_INFO.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="p-2 rounded-full bg-ivory-card border border-border-warm text-charcoal hover:border-gold"
              >
                <YoutubeIcon className="w-4 h-4" />
              </a>
              <a
                href={SITE_INFO.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="p-2 rounded-full bg-ivory-card border border-border-warm text-charcoal hover:border-gold"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <span className="font-editorial text-xl text-charcoal">
              Planning something special? Let’s create together.
            </span>
            <Link
              href="/contact"
              className="btn-gold inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider"
            >
              Plan Your Event <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <ReelModal
        isOpen={Boolean(modalTarget)}
        onClose={() => setModalTarget(null)}
        title={modalTarget?.title || ""}
        url={modalTarget?.url || SITE_INFO.socials.instagram}
        platform={modalTarget?.platform || "instagram"}
        embedUrl={modalTarget?.embedUrl}
      />
    </>
  );
}
