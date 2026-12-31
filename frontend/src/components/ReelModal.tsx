"use client";

import React, { useEffect } from "react";
import { X, ExternalLink } from "lucide-react";
import { normalizeEmbedUrl } from "@/data/siteData";

interface ReelModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  url: string;
  platform: "instagram" | "youtube";
  embedUrl?: string;
}

export default function ReelModal({
  isOpen,
  onClose,
  title,
  url,
  platform,
  embedUrl,
}: ReelModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const resolvedEmbed = embedUrl || normalizeEmbedUrl(url, platform);
  const isVertical = platform === "instagram";

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className={`relative bg-[#1A1512] border border-gold/30 rounded-2xl overflow-hidden shadow-2xl w-full ${
          isVertical ? "max-w-md" : "max-w-4xl"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
          <h3 className="font-editorial text-lg text-[#FAF6F0] truncate pr-4">
            {title}
          </h3>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-gold hover:underline px-2.5 py-1.5"
            >
              Open Original <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close video player"
              className="p-2 rounded-full text-[#FAF6F0]/80 hover:text-gold hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Video Frame or Link Prompt */}
        <div
          className={`w-full bg-black flex items-center justify-center ${
            isVertical ? "aspect-[9/16] max-h-[75vh]" : "aspect-video"
          }`}
        >
          {resolvedEmbed ? (
            <iframe
              src={resolvedEmbed}
              title={title}
              className="w-full h-full border-0"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="p-8 text-center space-y-4">
              <p className="text-sm text-[#FAF6F0]/80">
                Ready for your direct{" "}
                {platform === "instagram" ? "Instagram Reel" : "YouTube"} link.
                Click below to view on {platform}.
              </p>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider"
              >
                Watch on {platform === "instagram" ? "Instagram" : "YouTube"}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
