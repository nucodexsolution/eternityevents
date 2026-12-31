"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import {
  InstagramIcon,
  YoutubeIcon,
  LinkedinIcon,
} from "@/components/SocialIcons";
import { SERVICES, SITE_INFO } from "@/data/siteData";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About Us" },
  { href: "/services", label: "Services", hasDropdown: true },
  { href: "/portfolio", label: "Our Portfolio" },
  { href: "/reels", label: "Reels & Videos" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 bg-[#FAF6F0]/95 backdrop-blur-md border-b border-border-warm ${
        scrolled ? "shadow-md" : "shadow-xs"
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-3">
        {/* Brand Logo (Round Medallion) */}
        <Link
          href="/"
          className="flex items-center gap-2.5 shrink-0 focus:outline-none group"
          aria-label="Eternity Events Home"
        >
          <span className="w-14 h-14 rounded-full bg-white border border-gold/50 shadow-sm flex items-center justify-center overflow-hidden p-1 group-hover:border-gold transition-colors">
            <Image
              src="/images/eternity-logo.png"
              alt="Eternity Events"
              width={56}
              height={56}
              className="w-full h-full object-contain scale-110"
              priority
            />
          </span>
        </Link>

        {/* Desktop Nav - single line, zero wrapping */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-6"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            if (link.hasDropdown) {
              return (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <Link
                    href={link.href}
                    className={`inline-flex items-center gap-1 whitespace-nowrap text-[11px] xl:text-xs uppercase tracking-[0.08em] xl:tracking-[0.12em] py-2 transition-colors ${
                      isActive
                        ? "text-gold-dark font-semibold border-b-2 border-gold"
                        : "text-charcoal/85 hover:text-gold-dark font-medium"
                    }`}
                  >
                    {link.label}
                    <ChevronDown className="w-3.5 h-3.5 shrink-0" />
                  </Link>

                  <div
                    className={`absolute left-0 top-full pt-2 w-64 transition-all duration-200 ${
                      servicesOpen
                        ? "opacity-100 visible translate-y-0"
                        : "opacity-0 invisible -translate-y-1"
                    }`}
                  >
                    <div className="bg-[#FAF6F0] border border-border-warm rounded-xl shadow-xl py-2 overflow-hidden">
                      <Link
                        href="/services"
                        className="block px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-gold-dark hover:bg-ivory-deep"
                      >
                        All Services Overview
                      </Link>
                      <div className="h-px bg-border-warm my-1" />
                      {SERVICES.map((svc) => (
                        <Link
                          key={svc.slug}
                          href={`/services/${svc.slug}`}
                          className="block px-4 py-2 text-sm text-charcoal hover:bg-ivory-deep hover:text-gold-dark transition-colors"
                        >
                          {svc.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap text-[11px] xl:text-xs uppercase tracking-[0.08em] xl:tracking-[0.12em] py-2 transition-colors ${
                  isActive
                    ? "text-gold-dark font-semibold border-b-2 border-gold"
                    : "text-charcoal/85 hover:text-gold-dark font-medium"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-2 xl:gap-3 shrink-0">
          <div className="hidden xl:flex items-center gap-1">
            <a
              href={SITE_INFO.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="p-2 text-charcoal/75 hover:text-gold-dark transition-colors"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>
            <a
              href={SITE_INFO.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="p-2 text-charcoal/75 hover:text-gold-dark transition-colors"
            >
              <YoutubeIcon className="w-4 h-4" />
            </a>
            <a
              href={SITE_INFO.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2 text-charcoal/75 hover:text-gold-dark transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
          </div>
          <Link
            href="/contact"
            className="btn-gold whitespace-nowrap inline-flex items-center gap-2 px-4 xl:px-5 py-2.5 rounded-full text-[11px] xl:text-xs font-semibold uppercase tracking-wider"
          >
            Plan Your Event
            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="lg:hidden p-2.5 text-charcoal hover:text-gold-dark transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FAF6F0] border-t border-border-warm px-5 py-6 space-y-3 max-h-[85vh] overflow-y-auto shadow-lg">
          {NAV_LINKS.map((link) => (
            <div key={link.href}>
              <Link
                href={link.href}
                className={`block py-2.5 text-sm uppercase tracking-wider ${
                  pathname === link.href
                    ? "text-gold-dark font-semibold"
                    : "text-charcoal/90"
                }`}
              >
                {link.label}
              </Link>
              {link.hasDropdown && (
                <div className="pl-4 space-y-1.5 border-l border-gold/40 ml-2 mt-1">
                  {SERVICES.map((svc) => (
                    <Link
                      key={svc.slug}
                      href={`/services/${svc.slug}`}
                      className="block py-1.5 text-xs text-muted hover:text-gold-dark"
                    >
                      {svc.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          <div className="pt-4 border-t border-border-warm flex flex-col gap-3">
            <Link
              href="/contact"
              className="btn-gold w-full py-3 rounded-full text-center text-xs font-semibold uppercase tracking-wider"
            >
              Plan Your Event →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
