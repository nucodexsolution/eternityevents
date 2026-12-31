export const SITE_INFO = {
  brandName: "Eternity Events",
  tagline: "We Create. You Celebrate.",
  subTagline: "Turning your special moments into unforgettable memories.",
  established: "~2017",
  address:
    "Flat No. 4, Bharadwaj Apartment, Near Bank of Baroda, Jehan Circle Road, Gangapur Road, Nashik, Maharashtra – 422013",
  shortAddress: "Jehan Circle Road, Gangapur Road, Nashik",
  phones: ["+91 70306 44067", "+91 77748 02030"],
  primaryPhone: "+91 70306 44067",
  whatsappNumber: "917030644067",
  emails: ["eternityevent7@gmail.com", "eternityevents7@gmail.com"],
  primaryEmail: "eternityevent7@gmail.com",
  workingHours: "Mon – Sun: 10:00 AM – 8:00 PM",
  socials: {
    instagram: "https://instagram.com/eternityeventss",
    instagramHandle: "@eternityeventss",
    weddingwire:
      "https://www.weddingwire.in/wedding-planners/eternity-events--e370422",
    linkedin: "https://in.linkedin.com/company/eternityevents",
    youtube: "https://www.youtube.com/@eternityeventsnashik",
    facebook: "https://www.facebook.com/eternityeventsnashik",
  },
  rating: {
    score: "4.9",
    scale: "5",
    summary: "Based on 200+ Google Reviews",
  },
};

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  seoTitle: string;
  heroHeading: string;
  description: string;
  image: string;
  capabilities: { title: string; detail: string }[];
  faqs: { q: string; a: string }[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "wedding-planner-nashik",
    title: "Wedding Planning",
    shortTitle: "Wedding Planning",
    seoTitle: "Wedding Planner in Nashik | Eternity Events",
    heroHeading: "The Premier Luxury Wedding Planner in Nashik",
    description:
      "Turnkey wedding management from concept to teardown—venue scouting, hospitality, vendor orchestration, and seamless timeline execution.",
    image: "/images/home-hero-banner.png",
    capabilities: [
      {
        title: "Venue Sourcing & Management",
        detail:
          "Finding luxury Nashik resorts, vineyard estates, lawns, and heritage banquet venues.",
      },
      {
        title: "Bespoke Decor & Floral Design",
        detail:
          "Custom mandap installations, entrance styling, ambient lighting, and floral artistry.",
      },
      {
        title: "Vendor & Catering Coordination",
        detail:
          "Curating photographers, multi-cuisine catering, entertainment, and live counters.",
      },
      {
        title: "On-Site Day-Of Execution",
        detail:
          "Comprehensive timeline management, guest hospitality, and seamless rituals.",
      },
    ],
    faqs: [
      {
        q: "How early should we book a wedding planner in Nashik?",
        a: "We recommend booking 4 to 8 months in advance for full-scale weddings so we can lock in preferred venues and decor production timelines.",
      },
      {
        q: "Do you plan destination weddings in Nashik wine country & beyond?",
        a: "Yes. We manage celebrations across Nashik, Igatpuri, Trimbakeshwar, Lonavala, Pune, Mumbai, Goa, and Udaipur.",
      },
      {
        q: "Can you assist with guest hospitality and hotel bookings?",
        a: "Yes, our team handles guest check-in coordination, welcome hampers, airport/station transfers, and room block management.",
      },
    ],
  },
  {
    slug: "wedding-decoration-nashik",
    title: "Wedding Decoration",
    shortTitle: "Wedding Decoration",
    seoTitle: "Wedding Decorators in Nashik | Eternity Events",
    heroHeading: "Bespoke Wedding Decoration in Nashik",
    description:
      "Exquisite floral installations, custom mandap architecture, stage styling, fairy light canopies, and thematic reception tablescapes.",
    image: "/images/portfolio-reception-tablescape.png",
    capabilities: [
      {
        title: "Mandap & Stage Architecture",
        detail:
          "Symmetrical floral mandaps, crystal chandeliers, and custom backdrop structures.",
      },
      {
        title: "Floral & Candlelight Styling",
        detail:
          "Fresh ivory florals, cascading blooms, brass urns, and warm ambient candle styling.",
      },
      {
        title: "Reception Tablescapes",
        detail:
          "Curated centerpieces, runner florals, linen palettes, and personalized stationery.",
      },
      {
        title: "Entrance & Photobooths",
        detail:
          "Statement welcome arches, aisle runners, and interactive guest photo corners.",
      },
    ],
    faqs: [
      {
        q: "Can we customize the color palette and floral style?",
        a: "Every decor concept is tailored to your venue, lighting, and personal aesthetic—from warm ivory & champagne to vibrant traditional palettes.",
      },
      {
        q: "Do you handle venue lighting and trussing?",
        a: "Yes, our production team coordinates architectural uplighting, fairy canopies, and sound/AV staging.",
      },
    ],
  },
  {
    slug: "birthday-party-planner-nashik",
    title: "Birthday Parties",
    shortTitle: "Birthday Parties",
    seoTitle: "Birthday Party Planner in Nashik | Eternity Events",
    heroHeading: "Memorable Birthday Party Planning in Nashik",
    description:
      "Imaginative themes, custom balloon & floral arches, LED neon signage, entertainment, and joyful milestone celebrations.",
    image: "/images/service-birthday-celebration.png",
    capabilities: [
      {
        title: "Custom Theme Backdrops",
        detail:
          "Bespoke 3D backdrops, pastel balloon installations, and personalized signage.",
      },
      {
        title: "Entertainment & Emcees",
        detail:
          "Engaging hosts, games, magic shows, live music, and kids/adult activity zones.",
      },
      {
        title: "Dessert & Cake Styling",
        detail:
          "Coordinated dessert tables, floral plinths, and themed lighting.",
      },
      {
        title: "End-to-End Setup & Teardown",
        detail:
          "Punctual installation at homes, lawns, cafes, or banquet halls.",
      },
    ],
    faqs: [
      {
        q: "Do you organize both intimate home birthdays and grand milestone parties?",
        a: "Yes, we design intimate apartment setups as well as large banquet milestone celebrations for 1st, 25th, and 50th birthdays.",
      },
    ],
  },
  {
    slug: "baby-shower-decoration-nashik",
    title: "Baby Showers",
    shortTitle: "Baby Showers",
    seoTitle: "Baby Shower & Dohale Jevan Decoration in Nashik | Eternity Events",
    heroHeading: "Thoughtful Baby Showers & Dohale Jevan in Nashik",
    description:
      "Intimate, tasteful gatherings with soft floral arrangements, traditional swings, custom cutouts, and warm family hospitality.",
    image: "/images/about-section-image.png",
    capabilities: [
      {
        title: "Dohale Jevan & Namkaran",
        detail:
          "Traditional floral swings (jhula), marigold & rose accents, and cultural styling.",
      },
      {
        title: "Pastel & Ivory Themes",
        detail:
          "Delicate arches, welcome boards, and cozy lounge seating for expecting parents.",
      },
      {
        title: "Return Favors & Games",
        detail:
          "Curated keepsake hampers and interactive family celebration activities.",
      },
      {
        title: "Photography Coordination",
        detail:
          "Candid family portraits and gentle lighting for timeless memories.",
      },
    ],
    faqs: [
      {
        q: "Can you set up a traditional floral jhula for Dohale Jevan?",
        a: "Yes! Traditional floral swings with fresh jasmine, roses, and ivory drapes are among our most requested setups.",
      },
    ],
  },
  {
    slug: "corporate-event-management-nashik",
    title: "Corporate Events",
    shortTitle: "Corporate Events",
    seoTitle: "Corporate Event Management in Nashik | Eternity Events",
    heroHeading: "Corporate Event Management & Brand Galas in Nashik",
    description:
      "Conferences, annual galas, award nights, product launches, and brand activations executed with precision and polished AV production.",
    image: "/images/service-corporate-gala.png",
    capabilities: [
      {
        title: "Conferences & Award Nights",
        detail:
          "Stage branding, LED video walls, concert-grade audio, and executive seating.",
      },
      {
        title: "Product Launches & Activations",
        detail:
          "Exhibition stalls, store openings, experiential booths, and media backdrops.",
      },
      {
        title: "Artist & Anchor Management",
        detail:
          "Professional emcees, keynote coordination, live bands, and DJs.",
      },
      {
        title: "Hospitality & Logistics",
        detail:
          "Delegate registration desks, corporate gifting, and multi-cuisine gala dining.",
      },
    ],
    faqs: [
      {
        q: "Do you provide LED walls, sound, and technical crew?",
        a: "Yes, we manage full AV production including LED walls, truss lighting, microphones, and power backup.",
      },
    ],
  },
  {
    slug: "haldi-decoration-nashik",
    title: "Engagement & Haldi",
    shortTitle: "Engagement & Haldi",
    seoTitle: "Haldi & Engagement Decoration in Nashik | Eternity Events",
    heroHeading: "Vibrant Haldi, Mehendi & Engagement Decor in Nashik",
    description:
      "Sun-drenched marigold installations, brass urlis, floral canopies, ring ceremony stages, and energetic sangeet lighting.",
    image: "/images/service-engagement-haldi.png",
    capabilities: [
      {
        title: "Haldi & Mehendi Styling",
        detail:
          "Marigold backdrops, brass vessels, cane seating, and colorful drape canopies.",
      },
      {
        title: "Ring Ceremony Stages",
        detail:
          "Romantic floral arches, neon monograms, and candlelit cocktail lounges.",
      },
      {
        title: "Dhol, Tasha & Folk Touches",
        detail:
          "Traditional welcome troupes, phoolon ki chadar, and joyful baraat coordination.",
      },
      {
        title: "Sangeet Production",
        detail:
          "Dance floor trussing, cold pyros, and synchronized sound & lighting.",
      },
    ],
    faqs: [
      {
        q: "Can you manage Haldi in the morning and Sangeet the same evening?",
        a: "Yes, our production crew plans rapid venue turnarounds or parallel zone setups so every function starts on time.",
      },
    ],
  },
];

export interface PortfolioProject {
  id: string;
  title: string;
  venue: string;
  category:
    | "Weddings"
    | "Wedding Decor"
    | "Haldi & Mehendi"
    | "Birthdays"
    | "Baby Showers"
    | "Corporate";
  guests: string;
  summary: string;
  image: string;
  gallery: string[];
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "royal-mandap-nashik",
    title: "Royal Ivory Mandap Celebration",
    venue: "Gangapur Road Lawn, Nashik",
    category: "Weddings",
    guests: "450 Guests",
    summary:
      "Symmetrical floral mandap with warm champagne chandeliers, ivory draping, and candlelit aisle styling.",
    image: "/images/home-hero-banner.png",
    gallery: [
      "/images/home-hero-banner.png",
      "/images/portfolio-reception-tablescape.png",
      "/images/services-hero-banner.png",
    ],
  },
  {
    id: "enchanted-reception-tablescape",
    title: "Enchanted Reception Tablescape",
    venue: "Vineyard Estate, Nashik",
    category: "Wedding Decor",
    guests: "300 Guests",
    summary:
      "Long-table dining beneath warm string lights with fresh pastel florals, brass candlesticks, and custom menus.",
    image: "/images/portfolio-reception-tablescape.png",
    gallery: [
      "/images/portfolio-reception-tablescape.png",
      "/images/about-section-image.png",
    ],
  },
  {
    id: "vibrant-haldi-celebration",
    title: "Sunlit Marigold Haldi & Mehendi",
    venue: "Resort Courtyard, Nashik",
    category: "Haldi & Mehendi",
    guests: "180 Guests",
    summary:
      "Traditional marigold garlands, brass urlis, woven cane seating, and joyful floral shower moments.",
    image: "/images/service-engagement-haldi.png",
    gallery: [
      "/images/service-engagement-haldi.png",
      "/images/home-hero-banner.png",
    ],
  },
  {
    id: "grand-ballroom-reception",
    title: "Grand Ballroom Reception",
    venue: "Luxury Banquet Hall, Nashik",
    category: "Wedding Decor",
    guests: "500 Guests",
    summary:
      "Opulent indoor reception stage with cascading florals, warm uplighting, and coordinated guest hospitality.",
    image: "/images/services-hero-banner.png",
    gallery: [
      "/images/services-hero-banner.png",
      "/images/portfolio-reception-tablescape.png",
    ],
  },
  {
    id: "milestone-birthday-soiree",
    title: "Milestone Birthday Soirée",
    venue: "Private Lawn, Nashik",
    category: "Birthdays",
    guests: "120 Guests",
    summary:
      "Pastel & gold balloon artistry, custom backdrop, dessert plinths, and interactive family entertainment.",
    image: "/images/service-birthday-celebration.png",
    gallery: ["/images/service-birthday-celebration.png"],
  },
  {
    id: "corporate-excellence-gala",
    title: "Annual Corporate Excellence Gala",
    venue: "Convention Center, Nashik",
    category: "Corporate",
    guests: "350 Guests",
    summary:
      "Executive award night featuring widescreen stage production, concert lighting, and formal gala dining.",
    image: "/images/service-corporate-gala.png",
    gallery: ["/images/service-corporate-gala.png"],
  },
];

export interface ReelItem {
  id: string;
  title: string;
  category: string;
  platform: "instagram" | "youtube";
  url: string;
  embed_url?: string;
  thumbnail: string;
  duration: string;
  featured?: boolean;
}

export interface FeaturedVideo {
  title: string;
  subtitle: string;
  platform: "youtube" | "instagram";
  url: string;
  embed_url?: string;
  poster: string;
  duration: string;
}

/**
 * Link-driven Reel & Video Showcase configuration.
 * Drop any Instagram Reel URL or YouTube URL here (or in backend/data/reels.json)
 * and the site automatically normalizes it for modal/player playback.
 */
export const DEFAULT_FEATURED_VIDEO: FeaturedVideo = {
  title: "Eternity Events | Celebration Highlight Film",
  subtitle:
    "Experience the grandeur, floral artistry, and heartfelt moments crafted by Eternity Events.",
  platform: "youtube",
  url: "https://www.youtube.com/watch?v=6Wvnraob040",
  embed_url: "https://www.youtube.com/embed/6Wvnraob040?autoplay=1&rel=0",
  poster: "/images/home-hero-banner.png",
  duration: "Highlight Film",
};

export const DEFAULT_REELS: ReelItem[] = [
  {
    id: "reel-1",
    title: "Luxury Wedding Showcase",
    category: "Wedding Film",
    platform: "instagram",
    url: "https://www.instagram.com/reel/Dgo9iDaycOy/?utm_source=ig_web_copy_link&evlk=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
    thumbnail: "/images/home-hero-banner.png",
    duration: "Reel",
    featured: true,
  },
  {
    id: "reel-2",
    title: "Bespoke Event Decor",
    category: "Event Decor",
    platform: "instagram",
    url: "https://www.instagram.com/reel/DZ-UWocoCnr/?utm_source=ig_web_copy_link&gwpx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
    thumbnail: "/images/portfolio-reception-tablescape.png",
    duration: "Reel",
    featured: true,
  },
  {
    id: "reel-3",
    title: "Haldi & Sangeet Moments",
    category: "Haldi & Sangeet",
    platform: "instagram",
    url: "https://www.instagram.com/reel/DSVSbDniELv/?utm_source=ig_web_copy_link&fqnt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
    thumbnail: "/images/service-engagement-haldi.png",
    duration: "Reel",
    featured: true,
  },
  {
    id: "reel-4",
    title: "Grand Reception Styling",
    category: "Event Decor",
    platform: "instagram",
    url: "https://www.instagram.com/reel/DhM-tgvSLrs/?utm_source=ig_web_copy_link&knvt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
    thumbnail: "/images/services-hero-banner.png",
    duration: "Reel",
    featured: true,
  },
  {
    id: "reel-5",
    title: "Behind the Scenes Magic",
    category: "Behind the Scenes",
    platform: "instagram",
    url: "https://www.instagram.com/reel/DhIw-EEICVA/?utm_source=ig_web_copy_link&lqvp=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
    thumbnail: "/images/about-team-planning.png",
    duration: "Reel",
  },
  {
    id: "reel-6",
    title: "Celebration Highlights",
    category: "Wedding Film",
    platform: "instagram",
    url: "https://www.instagram.com/reel/DhVVpkYy9HH/?utm_source=ig_web_copy_link&lqvp=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
    thumbnail: "/images/about-section-image.png",
    duration: "Reel",
  },
  {
    id: "review-reel-1",
    title: "Client Review Story I",
    category: "Client Reviews",
    platform: "instagram",
    url: "https://www.instagram.com/reel/DTDXuxMCKI_/?utm_source=ig_web_copy_link&dmpr=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
    thumbnail: "/images/home-hero-banner.png",
    duration: "Review",
  },
  {
    id: "review-reel-2",
    title: "Client Review Story II",
    category: "Client Reviews",
    platform: "instagram",
    url: "https://www.instagram.com/reel/Dhh6XYbgFHA/?utm_source=ig_web_copy_link&jplx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
    thumbnail: "/images/portfolio-reception-tablescape.png",
    duration: "Review",
  },
  {
    id: "review-reel-3",
    title: "Client Review Story III",
    category: "Client Reviews",
    platform: "instagram",
    url: "https://www.instagram.com/reel/Dg9YPg9I-4y/?utm_source=ig_web_copy_link&fqnt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
    thumbnail: "/images/service-engagement-haldi.png",
    duration: "Review",
  },
];

export const CLIENT_REVIEW_REELS: ReelItem[] = DEFAULT_REELS.filter(
  (r) => r.category === "Client Reviews"
);

export const TESTIMONIALS = [
  {
    id: "t-1",
    quote:
      "Eternity Events made our wedding truly magical. Every detail—from the floral mandap to the dinner lighting and guest hospitality—was executed seamlessly.",
    author: "Priya & Rahul S.",
    event: "Wedding Planning & Decor · Nashik",
    source: "Google Reviews",
    featured: true,
  },
  {
    id: "t-2",
    quote:
      "The decor was breathtaking and the coordination was effortless. Having Eternity Events manage our daughter's wedding was the best decision we made.",
    author: "Meera & Anand K.",
    event: "Wedding · Nashik",
    source: "Google Reviews",
  },
  {
    id: "t-3",
    quote:
      "Flawless execution for our annual corporate gala! Highly professional, punctual, and creative theme design from stage to audio-visuals.",
    author: "Rohan D.",
    event: "Corporate Gala · Nashik",
    source: "LinkedIn",
  },
  {
    id: "t-4",
    quote:
      "They brought our vision to life for our engagement and Haldi function. The floral arrangements and color palette were stunning.",
    author: "Tanvi & Siddharth",
    event: "Engagement & Haldi · Nashik",
    source: "WeddingWire",
  },
  {
    id: "t-5",
    quote:
      "Planned our son's first birthday party with absolute perfection. Fun, vibrant, and completely stress-free for our family.",
    author: "Sneha & Vikrant P.",
    event: "Birthday Party · Nashik",
    source: "Google Reviews",
  },
  {
    id: "t-6",
    quote:
      "The team went above and beyond from initial mood boards to the final teardown. Warm, dependable, and deeply detail-oriented.",
    author: "Aditi & Gaurav",
    event: "Wedding · Trimbakeshwar",
    source: "WeddingWire",
  },
];

export const BLOG_POSTS = [
  {
    slug: "ultimate-guide-wedding-nashik",
    title:
      "The Ultimate Guide to Planning a Dream Wedding in Nashik: Venues, Seasons & Styling",
    category: "Wedding Planning",
    date: "October 24, 2026",
    readTime: "6 min read",
    excerpt:
      "From vineyard estates to riverside lawns and grand banquet pavilions, discover how to curate a seamless luxury celebration in the Wine Capital.",
    image: "/images/home-hero-banner.png",
    featured: true,
  },
  {
    slug: "mandap-decor-trends-nashik",
    title: "Breathtaking Mandap Decor Ideas for Modern Indian Weddings",
    category: "Decor Ideas",
    date: "October 18, 2026",
    readTime: "4 min read",
    excerpt:
      "From cascading tuberoses and crystal chandeliers to warm ivory drapery that photographs effortlessly at golden hour.",
    image: "/images/portfolio-reception-tablescape.png",
  },
  {
    slug: "haldi-mehendi-vibrant-decor",
    title: "A Guide to Haldi & Mehendi Decor: Vibrant & Traditional",
    category: "Decor Ideas",
    date: "September 14, 2026",
    readTime: "5 min read",
    excerpt:
      "Interactive marigold installations, brass urlis, and breathable canopy styling for sunlit morning celebrations.",
    image: "/images/service-engagement-haldi.png",
  },
  {
    slug: "planning-seamless-corporate-gala",
    title: "Planning a Seamless Corporate Gala: A Step-by-Step Guide",
    category: "Corporate Events",
    date: "September 28, 2026",
    readTime: "5 min read",
    excerpt:
      "Key considerations for audio-visual staging, executive hospitality, and cohesive brand storytelling.",
    image: "/images/service-corporate-gala.png",
  },
  {
    slug: "memorable-birthday-celebrations",
    title: "Trending Themes for Memorable Milestone Birthday Celebrations",
    category: "Birthday Celebrations",
    date: "October 05, 2026",
    readTime: "4 min read",
    excerpt:
      "Whimsical concepts, bespoke balloon architecture, and warm evening lighting for intimate and grand parties.",
    image: "/images/service-birthday-celebration.png",
  },
  {
    slug: "choosing-right-event-planner-nashik",
    title: "Choosing the Right Event Planner in Nashik: What to Look For",
    category: "Event Tips",
    date: "August 29, 2026",
    readTime: "5 min read",
    excerpt:
      "How to evaluate vendor networks, on-site coordination teams, and transparent milestone planning before you book.",
    image: "/images/about-team-planning.png",
  },
];

export function normalizeEmbedUrl(
  url: string,
  platform: "instagram" | "youtube"
): string {
  if (!url) return "";
  if (platform === "instagram" || url.includes("instagram.com")) {
    const match = url.match(/instagram\.com\/(?:reel|p)\/([A-Za-z0-9_-]+)/);
    if (match?.[1]) {
      return `https://www.instagram.com/reel/${match[1]}/embed/captioned/`;
    }
  }
  if (
    platform === "youtube" ||
    url.includes("youtube.com") ||
    url.includes("youtu.be")
  ) {
    const ytMatch = url.match(
      /(?:v=|youtu\.be\/|shorts\/)([A-Za-z0-9_-]{11})/
    );
    if (ytMatch?.[1]) {
      return `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&rel=0`;
    }
  }
  return "";
}
