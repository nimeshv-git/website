export interface Room {
  id: string;
  slug: string;
  name: string;
  rate: string;
  area: string;
  occupancy: string;
  description: string;
  features: string[];
  idealFor: string;
  image: string;
  imageAlt: string;
}

export const RESORT_BRAND = {
  name: "10xResort",
  tagline: "Where Nature Meets Extraordinary Experiences.",
  heroHeadline: "Escape the Ordinary. Find Your Extraordinary.",
  heroSubheadline: "Demo Property | Powered by 10xDS",
  intro:
    "Discover a tranquil retreat where plantation landscapes, thoughtful hospitality, and distinctive experiences come together. Whether you're seeking a romantic escape, a family holiday, or a refreshing break from everyday life, 10xResort invites you to slow down and reconnect with nature.",
  storyHeadline: "A Place to Pause. A World to Discover.",
  story:
    "Set amid the imagined plantation landscapes of Vandanmedu, Idukki, Kerala, 10xResort is conceived as a peaceful retreat shaped by nature, comfort, and meaningful experiences. From slow mornings surrounded by greenery to evenings spent beneath the open sky, every part of the resort experience is designed to help guests step away from routine and reconnect with what matters.",
  destination:
    "Vandanmedu, Idukki, Kerala (fictional demo location; replace or verify before publication).",
  demoDisclaimer:
    "All property details, room descriptions, rates, contact details, and experiences shown on this website are fictional demo content and should be treated as placeholders.",
  homeCta: "Discover Your Escape",
};

export const ACCOMMODATIONS_INTRO = {
  headline: "Find Your Perfect Escape.",
  subheadline: "Distinctive Stays. Extraordinary Moments.",
  intro:
    "Discover a collection of thoughtfully designed retreats, each offering its own character, atmosphere, and connection to nature. From elevated treehouse living and private pool villas to heritage-inspired residences and intimate cave suites, every accommodation at 10xResort is imagined to transform your stay into an experience worth remembering. Whether you seek secluded romance, family comfort, or an extraordinary escape into nature, find a space that feels uniquely yours.",
  signatureSummary:
    "Explore a collection of distinctive stays—from elevated treehouse living and private pool villas to heritage-inspired residences and intimate cave suites. Each space is designed to offer comfort, character, and a memorable connection to its surroundings.",
};

export const ROOMS: Room[] = [
  {
    id: "mistwood-canopy-treehouse",
    slug: "mistwood-canopy-treehouse",
    name: "Mistwood Canopy Treehouse",
    rate: "₹16,500 per night",
    area: "650 sq. ft.",
    occupancy: "2 adults + 1 child",
    description:
      "Elevated among the greenery, Mistwood Canopy Treehouse offers a distinctive retreat immersed in nature. Timber-inspired interiors, expansive windows, and a private balcony create an intimate space to unwind and take in the surrounding views.",
    features: [
      "King-size bed",
      "Private forest-view balcony",
      "Panoramic windows",
      "Timber-inspired interiors",
      "Rain shower",
      "Outdoor seating",
      "Minibar",
      "Smart TV",
      "Tea and coffee facilities",
      "Wi-Fi",
      "In-room dining",
    ],
    idealFor: "Couples, honeymooners, and nature lovers.",
    image: "/images/jungle-view-treehuts.jpg",
    imageAlt: "Mistwood Canopy Treehouse nestled among lush jungle canopy",
  },
  {
    id: "azure-private-pool-villa",
    slug: "azure-private-pool-villa",
    name: "Azure Private Pool Villa",
    rate: "₹22,500 per night",
    area: "1,000 sq. ft.",
    occupancy: "2 adults + 2 children",
    description:
      "Azure Private Pool Villa is imagined as a secluded sanctuary with contemporary comforts and a private plunge pool. A spacious living area and outdoor patio make it suited to relaxed, indulgent stays.",
    features: [
      "King bedroom",
      "Private plunge pool",
      "Sun loungers",
      "Garden patio",
      "Separate living area",
      "Premium bathroom with rain shower",
      "Bathtub",
      "Smart TV",
      "Minibar",
      "Coffee machine",
      "Toiletries",
      "Wi-Fi",
      "Private dining on request",
    ],
    idealFor: "Couples and guests seeking a premium private escape.",
    image: "/images/room-pool-villa.jpg",
    imageAlt: "Azure Private Pool Villa with serene evening pool and lounge",
  },
  {
    id: "spicewood-heritage-villa",
    slug: "spicewood-heritage-villa",
    name: "Spicewood Heritage Villa",
    rate: "₹14,500 per night",
    area: "850 sq. ft.",
    occupancy: "Up to 4 guests",
    description:
      "Inspired by plantation heritage, Spicewood Heritage Villa blends warm design with generous living spaces. Its veranda and inviting interiors create a comfortable retreat for families or couples.",
    features: [
      "King-size bed",
      "Separate living room",
      "Plantation-view veranda",
      "Heritage-inspired design",
      "Spacious bathroom",
      "Bathtub",
      "Dressing area",
      "Smart TV",
      "Minibar",
      "Tea and coffee facilities",
      "Wi-Fi",
      "Outdoor seating",
    ],
    idealFor: "Families and couples who appreciate spacious, character-rich accommodation.",
    image: "/images/room-heritage-villa.jpg",
    imageAlt: "Spicewood Heritage Villa with classic wrap-around veranda",
  },
  {
    id: "terrastone-cave-suite",
    slug: "terrastone-cave-suite",
    name: "TerraStone Cave Suite",
    rate: "₹12,900 per night",
    area: "720 sq. ft.",
    occupancy: "2 adults + 1 child",
    description:
      "TerraStone Cave Suite features an imaginative, earth-toned design inspired by natural textures. Ambient lighting and a cosy lounge corner create a distinctive atmosphere for a memorable stay.",
    features: [
      "King-size bed",
      "Stone-inspired interiors",
      "Lounge corner",
      "Premium bathroom",
      "Rain shower",
      "Ambient lighting",
      "Smart TV",
      "Minibar",
      "Tea and coffee facilities",
      "Toiletries",
      "Wi-Fi",
    ],
    idealFor: "Design enthusiasts and travellers looking for a unique stay.",
    image: "/images/room-cave-suite.jpg",
    imageAlt: "TerraStone Cave Suite with natural stone textures and warm ambiance",
  },
  {
    id: "highland-serenity-cottage",
    slug: "highland-serenity-cottage",
    name: "Highland Serenity Cottage",
    rate: "₹10,500 per night",
    area: "550 sq. ft.",
    occupancy: "Up to 3 guests",
    description:
      "Highland Serenity Cottage is a warm and welcoming retreat with a private veranda and calming garden or plantation views. Thoughtful essentials and a relaxed layout make it a comfortable choice for a peaceful getaway.",
    features: [
      "Queen-size bed",
      "Private veranda",
      "Garden or plantation views",
      "Lounge chair",
      "Modern bathroom with rain shower",
      "Smart TV",
      "Minibar",
      "Tea and coffee facilities",
      "Wi-Fi",
      "Wardrobe",
      "In-room dining",
    ],
    idealFor: "Couples and small families.",
    image: "/images/room-serenity-cottage.jpg",
    imageAlt: "Highland Serenity Cottage with warm timber bedroom",
  },
];

export const ACTIVITIES = [
  "Plantation walks",
  "Guided nature trails",
  "Jeep safari experiences",
  "Birdwatching",
  "Boating and fishing (subject to location and availability)",
  "Trekking",
  "Bonfire evenings",
  "Yoga and wellness sessions",
  "Spice garden and plantation tours",
];

export const DINING = {
  name: "The Spice Table",
  shortDescription:
    "A welcoming dining experience inspired by regional flavours and seasonal ingredients, complemented by familiar favourites and thoughtfully prepared dishes.",
  fullDescription:
    "Discover a relaxed dining destination inspired by Kerala's rich culinary traditions, fresh ingredients, and a selection of familiar international favourites. The menu and dining experiences shown in this demo are illustrative.",
};

export const FACILITIES = [
  "Swimming pool",
  "Multi-cuisine restaurant",
  "Wellness services",
  "Indoor games",
  "Children's activity area",
  "Library and lounge",
  "Spice boutique",
  "Event and celebration spaces",
  "Conference facilities",
  "Travel assistance",
];

export const DEMO_RESORT_CONTACT = {
  phone: "+91 98765 43210 (placeholder)",
  email: "hello@10xresort.demo (placeholder)",
  checkIn: "2:00 PM (demo policy)",
  checkOut: "11:00 AM (demo policy)",
  cta: "Plan Your Escape",
};

// Verified corporate contact and footer details from https://10xds.com/
export const CORPORATE_10XDS = {
  brandName: "Exponential Digital Solutions (10xDS)",
  shortName: "10xDS",
  copyright: "Copyright © 2026 Exponential Digital Solutions.",
  website: "https://10xds.com/",
  email: "connect@10xds.com",
  phones: [
    { region: "India (Trivandrum & Kochi)", number: "+91 471 254 4210", href: "tel:+914712544210" },
    { region: "UAE (Abu Dhabi)", number: "+971 506 577 193", href: "tel:+971506577193" },
    { region: "USA (California)", number: "+1 (415) 990 4343", href: "tel:+14159904343" },
  ],
  globalOffices: [
    {
      country: "India (Trivandrum)",
      address: "Module 1, Lower Ground Floor, Park Centre, Technopark, Trivandrum, Kerala, India - 695 581",
    },
    {
      country: "India (Kochi)",
      address: "Exponential Digital Solutions Pvt. Ltd., Office 1, Wing 2, 4th Floor, Jyothirmaya, Infopark Phase 2, Brahmapuram, Kochi, Kerala, India - 682 303",
    },
    {
      country: "UAE",
      address: "11th Floor, Al Wahda, Commercial Tower, Hazza bin Zayed 1st Street, Abu Dhabi, United Arab Emirates",
    },
    {
      country: "Bahrain",
      address: "Office No. 1015, Building No. 361, Road 1705, Block 317, Diplomatic Area, Manama, Bahrain",
    },
    {
      country: "USA",
      address: "PO Box 5466, Tallahassee, FL 32314, USA",
    },
  ],
  socials: [
    { name: "LinkedIn", url: "https://www.linkedin.com/company/exponential-digital-solutions/" },
    { name: "X / Twitter", url: "https://twitter.com/10xds" },
    { name: "Instagram", url: "https://www.instagram.com/exponential10xds/" },
    { name: "Facebook", url: "https://www.facebook.com/10xds" },
    { name: "YouTube", url: "https://www.youtube.com/channel/UCNOe5x7WKaodBtEptzoBXSg/" },
  ],
};
