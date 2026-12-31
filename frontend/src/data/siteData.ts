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
  emails: ["eternityevents7@gmail.com"],
  primaryEmail: "eternityevents7@gmail.com",
  workingHours: "Mon – Sun: 10:00 AM – 8:00 PM",
  socials: {
    instagram: "https://www.instagram.com/eternityeventss/",
    instagramHandle: "@eternityeventss",
    weddingwire:
      "https://www.weddingwire.in/wedding-planners/eternity-events--e370422",
    youtube: "https://www.youtube.com/@eternityevents",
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
    slug: "wedding-planning-and-management",
    title: "Wedding Planning and Management",
    shortTitle: "Wedding Planning & Management",
    seoTitle: "Wedding Planning and Management in Nashik | Eternity Events",
    heroHeading: "Wedding Planning and Management in Nashik",
    description:
      "Turnkey wedding management from concept to teardown—destination scouting, mandap & floral decor, Haldi & Sangeet styling, hospitality, and seamless execution.",
    image: "/images/home-hero-banner.png",
    capabilities: [
      {
        title: "Venue Sourcing & Destination Logistics",
        detail:
          "Scouting luxury Nashik resorts, vineyard estates, lawns, and destination venues with complete guest transit & hospitality.",
      },
      {
        title: "Mandap, Stage & Floral Decor",
        detail:
          "Custom mandap architecture, entrance styling, Haldi & Mehendi setups, fairy light canopies, and reception tablescapes.",
      },
      {
        title: "Catering, F&B & Vendor Orchestration",
        detail:
          "Curating multi-cuisine catering, live counters, photography, cinematography, and designer stationery.",
      },
      {
        title: "On-Site Day-Of Execution",
        detail:
          "Comprehensive timeline management, guest check-in hampers, Baraat coordination, and seamless rituals.",
      },
    ],
    faqs: [
      {
        q: "How early should we book wedding planning in Nashik?",
        a: "We recommend booking 4 to 8 months in advance for full-scale weddings so we can lock in preferred venues and decor production timelines.",
      },
      {
        q: "Do you plan destination weddings beyond Nashik?",
        a: "Yes. We manage celebrations across Nashik, Igatpuri, Trimbakeshwar, Lonavala, Pune, Mumbai, Goa, and Rajasthan.",
      },
    ],
  },
  {
    slug: "corporate-events",
    title: "Corporate Events",
    shortTitle: "Corporate Events",
    seoTitle: "Corporate Event Management in Nashik | Eternity Events",
    heroHeading: "Corporate Events & Brand Activations in Nashik",
    description:
      "Conferences, annual general meetings, award nights, corporate galas, product launches, and brand activations executed with precision.",
    image: "/images/service-corporate-gala.png",
    capabilities: [
      {
        title: "Conferences, Seminars & AGMs",
        detail:
          "Structured stage branding, executive seating, delegate registration desks, and punctual schedule management.",
      },
      {
        title: "Annual Galas & Award Nights",
        detail:
          "Formal gala dining, themed stage lighting, trophy presentation flow, and red-carpet hospitality.",
      },
      {
        title: "Product Launches & Store Openings",
        detail:
          "Experiential brand activations, exhibition stalls, media backdrops, and promotional setups.",
      },
      {
        title: "Corporate Gifting & Hospitality",
        detail:
          "Curated executive welcome hampers, multi-cuisine F&B coordination, and guest logistics.",
      },
    ],
    faqs: [
      {
        q: "Do you handle end-to-end corporate gala production?",
        a: "Yes, we manage venue sourcing, stage branding, audio-visuals, emcees, hospitality, and full on-site coordination.",
      },
    ],
  },
  {
    slug: "social-and-private-events",
    title: "Social and Private Events",
    shortTitle: "Social & Private Events",
    seoTitle: "Social & Private Event Planners in Nashik | Eternity Events",
    heroHeading: "Social and Private Events in Nashik",
    description:
      "Milestone birthdays, anniversaries, baby showers (Dohale Jevan), naming ceremonies, and intimate romantic celebrations tailored to your family.",
    image: "/images/service-birthday-celebration.png",
    capabilities: [
      {
        title: "Birthdays & Anniversaries",
        detail:
          "Custom theme backdrops, pastel & gold balloon architecture, LED neon signage, and dessert table styling.",
      },
      {
        title: "Baby Showers & Dohale Jevan",
        detail:
          "Traditional floral swings (jhula), Namkaran setups, baby arrival welcomes, and return favor hampers.",
      },
      {
        title: "Surprise & Romantic Setups",
        detail:
          "Candlelight room styling, private terrace dinners, and bespoke proposal setups.",
      },
      {
        title: "Intimate Family Hospitality",
        detail:
          "Punctual home, lawn, or banquet setup and teardown with interactive family entertainment.",
      },
    ],
    faqs: [
      {
        q: "Do you organize both intimate home setups and large banquet parties?",
        a: "Yes, we design intimate apartment setups as well as large banquet milestone celebrations.",
      },
    ],
  },
  {
    slug: "entertainment-and-artist-management",
    title: "Entertainment and Artist Management",
    shortTitle: "Entertainment & Artist Management",
    seoTitle: "Entertainment & Artist Management in Nashik | Eternity Events",
    heroHeading: "Entertainment and Artist Management",
    description:
      "Curated live singers, celebrity appearances, emcees/anchors, DJs, dance troupes, and traditional folk ensembles for weddings and corporate galas.",
    image: "/images/service-engagement-haldi.png",
    capabilities: [
      {
        title: "Live Bands, Singers & DJs",
        detail:
          "High-energy Sangeet DJs, acoustic sufi ensembles, and live concert performers.",
      },
      {
        title: "Anchors, Emcees & Celebrity Coordination",
        detail:
          "Experienced hosts, corporate moderators, and end-to-end celebrity hospitality & rider management.",
      },
      {
        title: "Traditional Folk & Baraat Troupes",
        detail:
          "Dhol-tasha squads, brass bands, shehnai players, and choreographed cultural welcome troupes.",
      },
      {
        title: "Show Flow & Artist Logistics",
        detail:
          "Soundcheck scheduling, green-room hospitality, travel coordination, and stage cue management.",
      },
    ],
    faqs: [
      {
        q: "Do you handle artist travel, hospitality, and technical riders?",
        a: "Yes, our team manages artist bookings, soundchecks, green-room arrangements, and full stage cueing.",
      },
    ],
  },
  {
    slug: "event-production-and-technical-management",
    title: "Event Production and Technical Management",
    shortTitle: "Event Production & Technicals",
    seoTitle: "Event Production & Technical Management in Nashik | Eternity Events",
    heroHeading: "Event Production and Technical Management",
    description:
      "Concert-grade sound systems, trussing, architectural lighting, LED video walls, staging, and power backup engineered for flawless live events.",
    image: "/images/services-hero-banner.png",
    capabilities: [
      {
        title: "Audio-Visuals & LED Video Walls",
        detail:
          "High-brightness LED backdrops, crisp line-array sound systems, and wireless mic management.",
      },
      {
        title: "Trussing & Concert Lighting",
        detail:
          "Architectural uplighting, moving heads, warm ambient wash, and synchronized Sangeet light shows.",
      },
      {
        title: "Custom Staging & Structural Fabrication",
        detail:
          "Multi-level stages, acrylic dance floors, weather-safe canopies, and custom set carpentry.",
      },
      {
        title: "Power Backup & Technical Crew",
        detail:
          "Silent generator backups, cabling safety, and dedicated on-site sound and lighting engineers.",
      },
    ],
    faqs: [
      {
        q: "Can you handle technical production for outdoor lawns and resorts?",
        a: "Yes, we provide complete trussing, outdoor-rated lighting, sound, LED walls, and silent generator backups.",
      },
    ],
  },
  {
    slug: "special-events-and-celebrations",
    title: "Special Events & Celebrations",
    shortTitle: "Special Events & Celebrations",
    seoTitle: "Special Events & Celebrations in Nashik | Eternity Events",
    heroHeading: "Special Events & Celebrations in Nashik",
    description:
      "Bespoke anniversary galas, cultural festivals, housewarmings, farewell soirées, and milestone gatherings crafted with signature elegance.",
    image: "/images/about-section-image.png",
    capabilities: [
      {
        title: "Milestone Anniversaries & Vow Renewals",
        detail:
          "Romantic candlelit dinners, floral arches, and intimate family celebration staging.",
      },
      {
        title: "Cultural, Festive & Community Events",
        detail:
          "Traditional decor installations, festive lighting, and curated hospitality for seasonal gatherings.",
      },
      {
        title: "Housewarmings & Naming Ceremonies",
        detail:
          "Warm floral entrances, auspicious traditional styling, and guest welcome hampers.",
      },
      {
        title: "Custom Concept & Theme Execution",
        detail:
          "Tailored mood boards, personalized signage, and full on-site coordination from start to finish.",
      },
    ],
    faqs: [
      {
        q: "Can you customize decor for unique or non-traditional celebration themes?",
        a: "Yes, we design bespoke concepts for any special milestone—from intimate home gatherings to grand resort celebrations.",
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
