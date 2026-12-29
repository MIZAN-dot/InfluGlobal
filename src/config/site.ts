/**
 * InfluGlobal: central content configuration.
 * Every contact detail, statistic, creator card and campaign on the site is
 * read from this file. Change it here and it changes everywhere.
 */
import comedy from "@/assets/creators/comedy.webp";
import fashion from "@/assets/creators/fashion.webp";
import finance from "@/assets/creators/finance.webp";
import gaming from "@/assets/creators/gaming.webp";
import lifestyle from "@/assets/creators/lifestyle.webp";
import founderPhoto from "@/assets/founder.webp";
import technology from "@/assets/creators/technology.webp";
import beautyCampaign from "@/assets/campaigns/beauty.webp";
import fintechCampaign from "@/assets/campaigns/fintech.webp";
import smartphoneCampaign from "@/assets/campaigns/smartphone.webp";

/* ------------------------------ Contact ------------------------------ */

export const contact = {
  founder: "Mizan",
  phoneDisplay: "+91 83559 00757",
  phoneHref: "tel:+918355900757",
  whatsappBase: "https://wa.me/918355900757",
  /** Official business email */
  email: "mizan@influglobal.in",
  /** Official Instagram business page */
  instagram:
    "https://www.instagram.com/influglobal.marketing?avpt=ejc2YjZoMmthcjhp",
  /** Founder / Brand LinkedIn profile */
  linkedin:
    "https://www.linkedin.com/in/khan-mizan-60971b376?utm_source=share_via&utm_content=profile&utm_medium=member_android",
};

export const whatsappMessages = {
  general:
    "Hello InfluGlobal, I would like to discuss an influencer marketing campaign for my brand. Please share the next steps.",
  creatorList:
    "Hello InfluGlobal, I would like to request your influencer list. Please let me know what campaign details you need from me.",
};

export const whatsappLink = (message: string = whatsappMessages.general) =>
  `${contact.whatsappBase}?text=${encodeURIComponent(message)}`;

/* ----------------------------- Navigation ---------------------------- */

export const navigation = [
  { label: "Home", id: "home" },
  { label: "About Us", id: "about" },
  { label: "Services", id: "services" },
  { label: "Our Work", id: "work" },
  { label: "Creators", id: "creators" },
  { label: "Contact", id: "contact" },
];

/* ------------------------------- About ------------------------------- */

export const agency = {
  summary:
    "InfluGlobal is an influencer marketing agency connecting brands with relevant content creators across India.",
};

/** Numbers count up when they scroll into view. Confirm each before launch. */
export const stats = [
  { value: 2, suffix: "+", label: "Years of industry experience" },
  { value: 2000, suffix: "+", label: "Engaged influencers" },
  { value: 6, suffix: "", label: "Niches in our multi-niche creator network" },
  { value: 1, suffix: "", label: "Team for campaign strategy & management" },
];

export const statsNote = "Figures reported by InfluGlobal.";

export const founder = {
  heading: "Meet Our Founder",
  name: contact.founder,
  designation: "Founder, InfluGlobal",
  description:
    "With a vision to connect brands with the right creators, Mizan founded InfluGlobal to help businesses build meaningful partnerships, strengthen brand awareness and achieve measurable growth through influencer marketing.",
  /**
   * To add the real portrait: save it as src/assets/founder.webp, import it at
   * the top of this file, and set `photo: founderPhoto`.
   */
  photo: founderPhoto,
};

/* ------------------------------ Services ----------------------------- */

export type ServiceIcon =
  | "campaign"
  | "discovery"
  | "collaboration"
  | "content"
  | "management"
  | "reporting";

export const services: { icon: ServiceIcon; title: string; text: string }[] = [
  {
    icon: "campaign",
    title: "Influencer Marketing Campaigns",
    text: "A complete campaign, from the first brief to the final post, built around one clear goal.",
  },
  {
    icon: "discovery",
    title: "Creator Discovery & Sourcing",
    text: "A shortlist of creators chosen for their audience, their content and their fit with your brand.",
  },
  {
    icon: "collaboration",
    title: "Brand Collaborations",
    text: "Partnerships with terms, deliverables and expectations agreed before anything is filmed.",
  },
  {
    icon: "content",
    title: "UGC Content Creation",
    text: "Creator-made videos and photos for your own ads, product pages and social channels.",
  },
  {
    icon: "management",
    title: "Campaign Management",
    text: "We handle outreach, scheduling, approvals and follow-ups, so you deal with one team.",
  },
  {
    icon: "reporting",
    title: "Performance Tracking & Reporting",
    text: "Reach, engagement and content links gathered into a report you can act on.",
  },
];

/* ------------------------------ Creators ----------------------------- */

export type CreatorId =
  | "technology"
  | "finance"
  | "lifestyle"
  | "comedy"
  | "fashion"
  | "gaming";

export type Creator = {
  id: CreatorId;
  name: string;
  instagram: string;
  category: string;
  shortLabel: string;
  followers: string;
  /** Use a verified figure, for example "4.2%". */
  engagement: string;
  image: string;
  alt: string;
};

const ENGAGEMENT_PENDING = "On request";

export const creators: Creator[] = [
  {
    id: "technology",
    name: "Arvind Kharra",
    instagram: "https://www.instagram.com/techmasterco?evlk=MTZ0dzhieXcxbThwMg==",
    category: "Technology Creator",
    shortLabel: "Tech",
    followers: "8.4M",
    engagement: ENGAGEMENT_PENDING,
    image: technology,
    alt: "Arvind Kharra, Technology Creator",
  },
  {
    id: "finance",
    name: "Bhavya Sharma",
    instagram: "https://www.instagram.com/bhavyasharmaai?dmpr=MW1rank5YzdxZWFkdA==",
    category: "Finance & Education Creator",
    shortLabel: "Finance",
    followers: "352K",
    engagement: ENGAGEMENT_PENDING,
    image: finance,
    alt: "Bhavya Sharma, Finance & Education Creator",
  },
  {
    id: "lifestyle",
    name: "Varun Yadav",
    instagram: "https://www.instagram.com/varuun_yadav?cnvx=MW1iMnlpOXkzdW8zag==",
    category: "Lifestyle Creator",
    shortLabel: "Lifestyle",
    followers: "2.9M",
    engagement: ENGAGEMENT_PENDING,
    image: lifestyle,
    alt: "Varun Yadav, Lifestyle Creator",
  },
  {
    id: "comedy",
    name: "Purav Jha",
    instagram: "https://www.instagram.com/puravjha?jplx=eTE4bjY4ZDdxMXJl",
    category: "Comedy & Entertainment Creator",
    shortLabel: "Comedy",
    followers: "7.3M",
    engagement: ENGAGEMENT_PENDING,
    image: comedy,
    alt: "Purav Jha, Comedy & Entertainment Creator",
  },
  {
    id: "fashion",
    name: "Aleeba Shakir",
    instagram: "https://www.instagram.com/aleeba.shakir_?bqrl=OTlqMWZ0ZDRkeW5p",
    category: "Fashion & Beauty Creator",
    shortLabel: "Beauty",
    followers: "857K",
    engagement: ENGAGEMENT_PENDING,
    image: fashion,
    alt: "Aleeba Shakir, Fashion & Beauty Creator",
  },
  {
    id: "gaming",
    name: "Gulrez Khan",
    instagram: "https://www.instagram.com/jokerkihaveli?bqrl=MTE5bWs2eTdwc3c4NA==",
    category: "Gaming Creator",
    shortLabel: "Gaming",
    followers: "2.1M",
    engagement: ENGAGEMENT_PENDING,
    image: gaming,
    alt: "Gulrez Khan, Gaming Creator",
  },
];

export const creatorsNote = "Follower counts are approximate and change over time.";

/** Briefs a visitor can pick in the hero, and the creators each one lights up. */
export const heroBriefs: { label: string; matches: CreatorId[] }[] = [
  { label: "Fintech app", matches: ["finance", "technology"] },
  { label: "Smartphone", matches: ["technology", "gaming"] },
  { label: "Beauty label", matches: ["fashion", "lifestyle"] },
  { label: "Snack brand", matches: ["comedy", "lifestyle", "gaming"] },
];

/* ----------------------------- Campaigns ----------------------------- */

export type Campaign = {
  title: string;
  category: string;
  objective: string;
  image: string;
  alt: string;
  /** true shows the "Sample concept" label. Set to false for real campaigns. */
  isConcept: boolean;
  /** Optional, shown only when filled in. Use for verified campaigns. */
  brand?: string;
  results?: string;
};

export const campaigns: Campaign[] = [
  {
    title: "Fintech App Awareness Campaign",
    category: "Finance & Technology",
    objective:
      "Build brand awareness and app discovery through finance and educational creators.",
    image: fintechCampaign,
    alt: "Hand holding a phone that shows a rising green graph",
    isConcept: true,
  },
  {
    title: "Smartphone Launch Campaign",
    category: "Technology",
    objective:
      "Generate product awareness through tech reviewers, unboxing videos and creator-led product demonstrations.",
    image: smartphoneCampaign,
    alt: "Smartphone being lifted from its box while a camera films",
    isConcept: true,
  },
  {
    title: "Lifestyle & Beauty Campaign",
    category: "Fashion & Beauty",
    objective:
      "Increase brand visibility through authentic lifestyle and beauty creator collaborations.",
    image: beautyCampaign,
    alt: "Beauty creator filming herself applying serum beside a ring light",
    isConcept: true,
  },
];

/* --------------------------- Why InfluGlobal -------------------------- */

export const reasons = [
  {
    title: "Relevant Creator Selection",
    text: "We start with who your customer already watches, then choose creators from there.",
  },
  {
    title: "Authentic Engagement",
    text: "Real comments and real conversations matter more to us than a large follower count.",
  },
  {
    title: "Strategic Campaign Planning",
    text: "Goal, format, timing and budget are settled before the first creator is contacted.",
  },
  {
    title: "Transparent Communication",
    text: "You know who is posting, what it costs and where each piece of content stands.",
  },
  {
    title: "Performance-Focused Approach",
    text: "We agree what success looks like at the start and report against it at the end.",
  },
];

/* ---------------------------- Testimonials --------------------------- */

/**
 * Placeholders only. Replace `quote`, `name` and `role` with approved client
 * feedback and set `isPlaceholder` to false.
 */
export const testimonials = [
  {
    quote: "Client feedback will appear here once a campaign is complete and the client has approved the quote.",
    name: "Client name",
    role: "Role, brand name",
    isPlaceholder: true,
  },
  {
    quote: "Reserved for a brand partner.",
    name: "Client name",
    role: "Role, brand name",
    isPlaceholder: true,
  },
  {
    quote: "Reserved for a creator we work with.",
    name: "Creator name",
    role: "Creator category",
    isPlaceholder: true,
  },
];

/* ---------------------------- Enquiry form --------------------------- */

export const budgets = [
  "Under ₹50,000",
  "₹50,000 – ₹2 lakh",
  "₹2 lakh – ₹5 lakh",
  "₹5 lakh – ₹10 lakh",
  "Above ₹10 lakh",
  "Not decided yet",
];
