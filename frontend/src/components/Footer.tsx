import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Phone,
  Mail,
  ArrowRight,
} from "lucide-react";
import {
  InstagramIcon,
  YoutubeIcon,
  LinkedinIcon,
} from "@/components/SocialIcons";
import { SITE_INFO } from "@/data/siteData";

export default function Footer() {
  return (
    <footer className="relative bg-[#1A1512] text-[#FAF6F0] overflow-hidden border-t border-gold/20">
      {/* Subtle botanical background texture */}
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none bg-cover bg-center"
        style={{ backgroundImage: "url('/images/footer-botanical-pattern.png')" }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="w-14 h-14 rounded-full bg-white border border-gold/50 shadow-sm flex items-center justify-center overflow-hidden p-1 shrink-0">
                <Image
                  src="/images/eternity-logo.png"
                  alt="Eternity Events Logo"
                  width={56}
                  height={56}
                  className="w-full h-full object-contain scale-110"
                />
              </span>
              <div>
                <span className="block font-editorial text-xl tracking-[0.15em] uppercase font-semibold">
                  Eternity Events
                </span>
                <span className="block text-xs text-gold italic">
                  {SITE_INFO.tagline}
                </span>
              </div>
            </Link>
            <p className="text-sm text-[#FAF6F0]/70 leading-relaxed">
              Luxury event management, bespoke wedding planning, and curated
              decor production across Nashik and destination venues.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-gold font-semibold mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF6F0]/80">
              <li>
                <Link href="/" className="hover:text-gold transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about-us"
                  className="hover:text-gold transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-gold transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="hover:text-gold transition-colors"
                >
                  Our Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/reels"
                  className="hover:text-gold transition-colors"
                >
                  Reels &amp; Videos
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="hover:text-gold transition-colors"
                >
                  Blog &amp; Inspiration
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-gold transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Verified Contact Details */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-gold font-semibold mb-4">
              Get In Touch
            </h3>
            <ul className="space-y-3 text-sm text-[#FAF6F0]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-1" />
                <span>{SITE_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <a
                  href={`tel:${SITE_INFO.primaryPhone.replace(/\s+/g, "")}`}
                  className="hover:text-gold transition-colors"
                >
                  {SITE_INFO.primaryPhone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <a
                  href={`mailto:${SITE_INFO.primaryEmail}`}
                  className="hover:text-gold transition-colors"
                >
                  {SITE_INFO.primaryEmail}
                </a>
              </li>
            </ul>
          </div>

          {/* Follow & CTA */}
          <div className="space-y-5">
            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] text-gold font-semibold mb-4">
                Follow Us
              </h3>
              <div className="flex items-center gap-3">
                <a
                  href={SITE_INFO.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-[#FAF6F0]/80 hover:border-gold hover:text-gold transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href={SITE_INFO.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-[#FAF6F0]/80 hover:border-gold hover:text-gold transition-colors"
                >
                  <YoutubeIcon className="w-4 h-4" />
                </a>
                <a
                  href={SITE_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-[#FAF6F0]/80 hover:border-gold hover:text-gold transition-colors"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
              </div>
            </div>

            <Link
              href="/contact"
              className="btn-gold inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider"
            >
              Plan Your Event
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#FAF6F0]/60">
          <p>
            © 2026 {SITE_INFO.brandName}. All Rights Reserved.
          </p>
          <p>
            Developed by{" "}
            <a
              href="https://www.nucodex.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:underline font-medium"
            >
              Nucodex Solutions
            </a>
          </p>
          <div className="flex items-center gap-4">
            <Link href="/contact" className="hover:text-gold transition-colors">
              Privacy Policy
            </Link>
            <span>|</span>
            <Link href="/contact" className="hover:text-gold transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
