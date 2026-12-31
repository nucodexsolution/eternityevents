"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Play, ArrowRight } from "lucide-react";
import { InstagramIcon } from "@/components/SocialIcons";
import {
  API_BASE_URL,
  DEFAULT_REELS,
  ReelItem,
  SITE_INFO,
} from "@/data/siteData";
import ReelModal from "@/components/ReelModal";

interface ReelsShowcaseSectionProps {
  limit?: number;
  showFollowCard?: boolean;
}

export default function ReelsShowcaseSection({
  limit = 4,
  showFollowCard = true,
}: ReelsShowcaseSectionProps) {
  const [reels, setReels] = useState<ReelItem[]>(DEFAULT_REELS.slice(0, limit));
  const [activeReel, setActiveReel] = useState<ReelItem | null>(null);

  useEffect(() => {
    let active = true;
    fetch(`${API_BASE_URL}/api/reels`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active && data?.reels?.length) {
          setReels(data.reels.slice(0, limit));
        }
      })
      .catch(() => {
        // Keep default link-driven config if backend isn't running
      });
    return () => {
      active = false;
    };
  }, [limit]);

  return (
    <section className="py-16 lg:py-24 bg-ivory-deep/60 border-y border-border-warm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-3 space-y-4">
            <span className="editorial-divider">Reels &amp; Videos</span>
            <h2 className="font-editorial text-4xl sm:text-5xl text-charcoal leading-[1.08]">
              Experience the{" "}
              <span className="italic text-gold-dark">Magic</span>
            </h2>
            <p className="text-sm text-muted leading-relaxed">
              Watch our latest wedding films, floral mandap reveals, and
              behind-the-scenes celebration highlights.
            </p>
            <Link
              href="/reels"
              className="btn-outline-gold inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider"
            >
              Explore Reels
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* 9:16 Vertical Reel Cards */}
          <div
            className={`lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4`}
          >
            {reels.map((reel) => (
              <button
                key={reel.id}
                type="button"
                onClick={() => setActiveReel(reel)}
                className="group relative aspect-[9/16] rounded-2xl overflow-hidden bg-charcoal text-left shadow-md focus:outline-none focus:ring-2 focus:ring-gold"
                aria-label={`Play ${reel.title}`}
              >
                <Image
                  src={reel.thumbnail}
                  alt={reel.title}
                  fill
                  sizes="(max-width: 640px) 45vw, 18vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-12 h-12 rounded-full bg-white/25 backdrop-blur-md border border-white/50 flex items-center justify-center text-white group-hover:bg-gold group-hover:text-charcoal group-hover:border-gold transition-all">
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  </span>
                </div>
                <div className="absolute bottom-3 inset-x-3">
                  <span className="block text-[10px] uppercase tracking-wider text-gold font-semibold">
                    {reel.duration}
                  </span>
                  <span className="block text-xs font-medium text-white truncate">
                    {reel.title}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Follow Us Card */}
          {showFollowCard && (
            <div className="lg:col-span-2 flex flex-col items-center justify-center text-center p-6 rounded-2xl bg-ivory-card border border-border-warm">
              <span className="text-xs font-semibold uppercase tracking-widest text-charcoal mb-3">
                Follow Us
              </span>
              <a
                href={SITE_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Eternity Events on Instagram"
                className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] flex items-center justify-center text-white shadow-md hover:scale-105 transition-transform mb-3"
              >
                <InstagramIcon className="w-7 h-7" />
              </a>
              <span className="text-xs text-muted">
                {SITE_INFO.socials.instagramHandle}
              </span>
              <span className="text-[11px] text-muted mt-0.5">
                for more inspiration
              </span>
            </div>
          )}
        </div>
      </div>

      <ReelModal
        isOpen={Boolean(activeReel)}
        onClose={() => setActiveReel(null)}
        title={activeReel?.title || ""}
        url={activeReel?.url || SITE_INFO.socials.instagram}
        platform={activeReel?.platform || "instagram"}
        embedUrl={activeReel?.embed_url}
      />
    </section>
  );
}
