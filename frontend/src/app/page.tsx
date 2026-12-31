import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Play,
  Heart,
  Sparkles,
  Briefcase,
  Music,
  Sliders,
  Gem,
  Star,
} from "lucide-react";
import {
  BLOG_POSTS,
  SERVICES,
  SITE_INFO,
  TESTIMONIALS,
} from "@/data/siteData";
import ReelsShowcaseSection from "@/components/ReelsShowcaseSection";

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  "wedding-planning-and-management": (
    <Heart className="w-6 h-6 text-gold-dark" />
  ),
  "corporate-events": <Briefcase className="w-6 h-6 text-gold-dark" />,
  "social-and-private-events": <Sparkles className="w-6 h-6 text-gold-dark" />,
  "entertainment-and-artist-management": (
    <Music className="w-6 h-6 text-gold-dark" />
  ),
  "event-production-and-technical-management": (
    <Sliders className="w-6 h-6 text-gold-dark" />
  ),
  "special-events-and-celebrations": <Gem className="w-6 h-6 text-gold-dark" />,
};

export default function HomePage() {
  const featuredTestimonial = TESTIMONIALS[0];
  const latestPosts = BLOG_POSTS.slice(0, 3);

  return (
    <>
      {/* 1. Hero Section */}
      <section className="relative min-h-[88vh] flex items-center pt-20 overflow-hidden bg-charcoal">
        <Image
          src="/images/home-hero-banner.png"
          alt="Luxury outdoor floral wedding mandap styled by Eternity Events in Nashik"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#1A1512]/90 via-[#1A1512]/65 to-[#1A1512]/25"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="max-w-2xl space-y-6">
            <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-gold font-semibold">
              <span className="w-8 h-px bg-gold" />
              Premium Event Management in Nashik
            </span>

            <h1 className="font-editorial text-5xl sm:text-6xl lg:text-7xl font-medium text-[#FAF6F0] leading-[1.04]">
              We Create. <br />
              <span className="gold-shimmer-text italic font-normal">
                You Celebrate.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#FAF6F0]/85 max-w-xl leading-relaxed">
              {SITE_INFO.subTagline} From timeless floral mandaps in Nashik to
              curated destination weddings and milestone celebrations.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/services"
                className="btn-gold inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider"
              >
                Explore Our Services
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/reels"
                className="btn-outline-light inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider"
              >
                <span className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center">
                  <Play className="w-3 h-3 fill-current ml-0.5" />
                </span>
                Watch Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Services Overview Strip */}
      <section className="py-16 lg:py-20 bg-ivory border-b border-border-warm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12">
            <span className="editorial-divider">Our Services</span>
            <h2 className="font-editorial text-4xl sm:text-5xl text-charcoal">
              Events for Every Occasion
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {SERVICES.map((svc) => (
              <Link
                key={svc.slug}
                href={`/services/${svc.slug}`}
                className="group bg-ivory-card border border-border-warm rounded-2xl p-6 text-center hover:border-gold hover:shadow-md transition-all flex flex-col items-center justify-center gap-3"
              >
                <div className="w-12 h-12 rounded-full bg-ivory-deep border border-border-warm flex items-center justify-center group-hover:bg-gold/15 group-hover:border-gold transition-colors">
                  {SERVICE_ICONS[svc.slug]}
                </div>
                <span className="font-editorial text-lg font-medium text-charcoal group-hover:text-gold-dark transition-colors leading-snug">
                  {svc.shortTitle}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Portfolio Preview */}
      <section className="py-16 lg:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-4 space-y-5">
              <span className="editorial-divider">Our Portfolio</span>
              <h2 className="font-editorial text-4xl sm:text-5xl text-charcoal leading-[1.08]">
                A Gallery of{" "}
                <span className="italic text-gold-dark">Beautiful Moments</span>
              </h2>
              <p className="text-sm text-muted leading-relaxed">
                Explore our bespoke event setups, floral mandaps, and
                candlelit reception tablescapes crafted across Nashik and
                destination venues.
              </p>
              <Link
                href="/portfolio"
                className="btn-outline-gold inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider"
              >
                View Portfolio
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-12 gap-4">
              <Link
                href="/portfolio"
                className="sm:col-span-7 relative aspect-[4/3] sm:aspect-auto sm:h-[360px] rounded-2xl overflow-hidden group shadow-md"
              >
                <Image
                  src="/images/home-hero-banner.png"
                  alt="Luxury floral mandap setup by Eternity Events"
                  fill
                  sizes="(max-width: 640px) 100vw, 45vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>
              <div className="sm:col-span-5 grid grid-cols-2 sm:grid-cols-1 gap-4">
                <Link
                  href="/portfolio"
                  className="relative h-[172px] rounded-2xl overflow-hidden group shadow-md"
                >
                  <Image
                    src="/images/portfolio-reception-tablescape.png"
                    alt="Candlelit wedding reception tablescape"
                    fill
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
                <Link
                  href="/portfolio"
                  className="relative h-[172px] rounded-2xl overflow-hidden group shadow-md"
                >
                  <Image
                    src="/images/services-hero-banner.png"
                    alt="Grand ballroom wedding reception decor"
                    fill
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Reels & Videos Showcase */}
      <ReelsShowcaseSection limit={4} showFollowCard={true} />

      {/* 5. About Preview + Testimonials & Rating */}
      <section className="py-16 lg:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* About Editorial Card */}
            <div className="lg:col-span-6 relative rounded-3xl overflow-hidden bg-charcoal min-h-[340px] flex items-end p-8 sm:p-10 shadow-lg">
              <Image
                src="/images/about-section-image.png"
                alt="Warm floral centerpiece and candlelight decor by Eternity Events"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#1A1512]/95 via-[#1A1512]/70 to-[#1A1512]/25"
                aria-hidden="true"
              />
              <div className="relative z-10 space-y-4 max-w-md">
                <span className="text-[11px] uppercase tracking-[0.22em] text-gold font-semibold">
                  About Eternity Events
                </span>
                <h2 className="font-editorial text-3xl sm:text-4xl text-[#FAF6F0] leading-tight">
                  Crafting Celebrations with Passion
                </h2>
                <p className="text-sm text-[#FAF6F0]/80 leading-relaxed">
                  Established around {SITE_INFO.established}, we specialize in
                  thoughtful wedding planning, custom decor production, and
                  dependable coordination across Nashik and beyond.
                </p>
                <Link
                  href="/about-us"
                  className="btn-gold inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider"
                >
                  Know More About Us
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Testimonials + Rating */}
            <div className="lg:col-span-6 bg-ivory-card border border-border-warm rounded-3xl p-8 sm:p-10 flex flex-col justify-between gap-8 shadow-sm">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <span className="editorial-divider">Testimonials</span>
                  <Link
                    href="/testimonials"
                    className="text-xs font-semibold text-gold-dark hover:underline"
                  >
                    Read All Reviews →
                  </Link>
                </div>
                <h2 className="font-editorial text-3xl sm:text-4xl text-charcoal">
                  What Our Clients Say
                </h2>
                <blockquote className="text-base sm:text-lg text-charcoal-soft leading-relaxed italic font-editorial">
                  “{featuredTestimonial.quote}”
                </blockquote>
                <div className="pt-1">
                  <p className="text-sm font-semibold text-charcoal">
                    {featuredTestimonial.author}
                  </p>
                  <p className="text-xs text-muted">
                    {featuredTestimonial.event}
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-border-warm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-baseline gap-1">
                    <span className="font-editorial text-4xl font-semibold text-charcoal">
                      {SITE_INFO.rating.score}
                    </span>
                    <span className="text-lg text-muted">
                      /{SITE_INFO.rating.scale}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-gold my-1">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs text-muted">
                    {SITE_INFO.rating.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 text-xs text-charcoal">
                  <span className="px-3 py-1.5 rounded-full bg-ivory-deep border border-border-warm font-medium">
                    Google Reviews
                  </span>
                  <a
                    href={SITE_INFO.socials.weddingwire}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-full bg-ivory-deep border border-border-warm font-medium hover:border-gold transition-colors"
                  >
                    WeddingWire Verified
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Latest Updates / Blog Preview */}
      <section className="py-16 lg:py-24 bg-ivory-deep/60 border-t border-border-warm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-3 space-y-4">
              <span className="text-xs uppercase tracking-[0.22em] text-gold-dark font-semibold">
                Latest Updates
              </span>
              <h2 className="font-editorial text-4xl text-charcoal leading-tight">
                Ideas, Inspirations &amp; Event Trends
              </h2>
              <p className="text-sm text-muted leading-relaxed">
                Discover practical planning guides, floral trends, and Nashik
                venue insights.
              </p>
              <Link
                href="/blog"
                className="btn-outline-gold inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider"
              >
                Explore Blog
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {latestPosts.map((post) => (
                <Link
                  key={post.slug}
                  href="/blog"
                  className="group bg-ivory-card border border-border-warm rounded-2xl overflow-hidden hover:border-gold hover:shadow-md transition-all flex flex-col"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 28vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-gold-dark font-semibold">
                        {post.category}
                      </span>
                      <h3 className="font-editorial text-xl text-charcoal mt-1 group-hover:text-gold-dark transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-charcoal">
                      Read Article <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
