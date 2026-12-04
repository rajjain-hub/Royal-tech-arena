import heroStudioImg from '../assets/images/hero_studio_showcase_1796406529328.jpg';
import ecommerceImg from '../assets/images/portfolio_ecommerce_crisp_1796406917559.jpg';
import saasImg from '../assets/images/portfolio_mobileapp_crisp_1796406919434.jpg';
import businessImg from '../assets/images/portfolio_corporate_crisp_1796406920006.jpg';

export type CurrencyCode = 'INR' | 'USD';

export const CONTACT_INFO = {
  brand: 'Royal Tech Arena',
  founder: 'Raj Jain',
  role: 'Full-Stack Web Developer & Studio Founder',
  phoneDisplay: '+91 94797 23120',
  phoneHref: 'tel:+919479723120',
  whatsappHref:
    'https://wa.me/919479723120?text=Hi%20Raj%2C%20I%20would%20like%20to%20discuss%20building%20a%20website%20with%20Royal%20Tech%20Arena.',
  email: 'royaltecharena@gmail.com',
  emailHref: 'mailto:royaltecharena@gmail.com?subject=Website%20Project%20Inquiry',
  linkedinHref: 'https://www.linkedin.com/in/raj-jain-588164352',
  githubHref: 'https://github.com/rajjain-hub',
  responseSla: 'Replies within 24 hours · Remote across global time zones',
};

export const HERO_IMAGE = heroStudioImg;

export interface CapabilityItem {
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
  spanTwo: boolean;
}

export const CAPABILITIES: CapabilityItem[] = [
  {
    number: '01.',
    title: 'Business Websites & Management Admin Panel',
    summary:
      'Responsive company websites paired with an intuitive website management admin panel so you can edit text, services, banners, and customer leads without touching code.',
    deliverables: [
      'Custom responsive layout across mobile, tablet, and desktop',
      'Website management admin panel for instant content, pricing & lead updates',
      'Validated inquiry forms, WhatsApp routing, and technical SEO setup',
    ],
    spanTwo: true,
  },
  {
    number: '02.',
    title: 'E-Commerce & Checkout Stores',
    summary:
      'Fast online storefronts with streamlined product management, cart state, and trusted payment gateways.',
    deliverables: [
      'Razorpay, UPI, or Stripe checkout integration',
      'Product inventory dashboard and instant order notifications',
    ],
    spanTwo: false,
  },
  {
    number: '03.',
    title: 'Mobile & Custom App Development',
    summary:
      'Android, iOS, and full-stack web applications engineered with authentication, real-time databases, and admin dashboards.',
    deliverables: [
      'Cross-platform mobile apps (Android & iOS) and web apps',
      'User login, database APIs, push alerts, and role-based admin controls',
    ],
    spanTwo: false,
  },
  {
    number: '04.',
    title: 'Cloud Storage Facility, Hosting & Speed Optimization',
    summary:
      'Reliable cloud storage for high-resolution photos, downloadable PDFs, and automated backups—plus custom domain and managed hosting setup.',
    deliverables: [
      'Cloud storage facility for media assets, invoices, and automated backups',
      'Custom domain (.com / .in), SSL certificate & fast cloud hosting setup',
      'Clean deployment and full source code ownership',
    ],
    spanTwo: true,
  },
];

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  stack: string;
  turnaround: string;
  outcome: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'monarque-store',
    title: 'Monarque Commerce Storefront',
    category: 'E-Commerce',
    stack: 'React · TypeScript · Admin Panel',
    turnaround: '7 Days',
    outcome: '1.1s First Contentful Paint · 2-step mobile checkout',
    description:
      'Product catalog architecture, cloud media storage, and frictionless mobile checkout built to maximize completed orders.',
    image: ecommerceImg,
    imageAlt: 'Straight-on view of a crisp laptop displaying a modern furniture e-commerce storefront',
  },
  {
    id: 'aether-portal',
    title: 'Aether Mobile & Web App Portal',
    category: 'App Development',
    stack: 'React Native · Node.js · Cloud DB',
    turnaround: '10 Days',
    outcome: 'Android, iOS & Web · Real-time KPI & user portal',
    description:
      'Cross-platform application and dashboard featuring live analytics, customer login, push alerts, and automated billing workflows.',
    image: saasImg,
    imageAlt: 'Top-down view of two smartphones displaying a crisp royal blue mobile dashboard app',
  },
  {
    id: 'nexus-booking',
    title: 'Nexus Corporate & Booking Hub',
    category: 'Lead Generation',
    stack: 'Responsive Web · Technical SEO',
    turnaround: '5 Days',
    outcome: '98 Lighthouse Performance · Instant quote routing',
    description:
      'Service showcase and consultation booking flow engineered for clarity on desktop and one-handed navigation on mobile.',
    image: businessImg,
    imageAlt: 'Straight-on view of a studio desktop monitor displaying a clean navy and white corporate website',
  },
];

export interface PricingTier {
  id: string;
  name: string;
  tagline: string;
  inrPrice: string;
  usdPrice: string;
  delivery: string;
  featured: boolean;
  features: string[];
  ctaLabel: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter Website',
    tagline: 'For freelancers, creators, and local businesses launching fast.',
    inrPrice: '₹1,999',
    usdPrice: '$29',
    delivery: '3–5 Days Delivery',
    featured: false,
    features: [
      '1–3 responsive sections or landing pages',
      'Modern gradient styling & mobile-first layout',
      'Contact form + direct WhatsApp & call buttons',
      'On-page SEO meta tags & social preview card',
      'Full source code & domain/hosting setup (extra charges apply)',
    ],
    ctaLabel: 'Select Starter Website',
  },
  {
    id: 'growth',
    name: 'Business Website',
    tagline: 'Best value for growing brands wanting a complete multi-page website.',
    inrPrice: '₹2,999',
    usdPrice: '$45',
    delivery: '5–7 Days Delivery',
    featured: true,
    features: [
      'Up to 6 custom responsive pages',
      'Interactive quote form or booking workflow',
      'Portfolio, services & payment/UPI integration',
      '95+ Core Web Vitals performance tuning',
      'Analytics setup & 14 days post-launch support',
    ],
    ctaLabel: 'Select Business Website',
  },
  {
    id: 'custom',
    name: 'Mobile & Web App',
    tagline: 'Custom Android/iOS or full-stack web app development built to scale.',
    inrPrice: '₹3,499+',
    usdPrice: '$55+',
    delivery: '7–14 Days Delivery',
    featured: false,
    features: [
      'Android, iOS, or full-stack React & Node.js app',
      'User login, database & admin dashboard',
      'Razorpay, UPI, or Stripe payment integration',
      'Automated email / WhatsApp lead notifications',
      '30 days priority support & source code handover',
    ],
    ctaLabel: 'Select App Development',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01.',
    title: 'Discovery Call',
    description:
      'A focused 20-minute call or WhatsApp chat to clarify your website or app goals, users, and deadline.',
  },
  {
    step: '02.',
    title: 'Written Scope & Fixed Quote',
    description:
      'You receive a clear breakdown of pages, app screens, features, timeline, and affordable fixed pricing.',
  },
  {
    step: '03.',
    title: 'Live Progress Previews',
    description:
      'Test real working staging links on your phone and desktop as your website or app is built.',
  },
  {
    step: '04.',
    title: 'Launch & Full Ownership',
    description:
      'Clean production launch on your domain or app store with full source code access and support.',
  },
];

export interface ExtraChargeItem {
  id: string;
  title: string;
  inrPrice: string;
  usdPrice: string;
  billingCycle: string;
  description: string;
}

export const EXTRA_CHARGES: ExtraChargeItem[] = [
  {
    id: 'domain',
    title: 'Custom Domain (.in / .com)',
    inrPrice: '₹799 – ₹1,199',
    usdPrice: '$12 – $15',
    billingCycle: 'per year',
    description:
      'Branded web address registration, DNS configuration, WHOIS privacy, and renewal management.',
  },
  {
    id: 'hosting',
    title: 'Managed Cloud Hosting + SSL',
    inrPrice: '₹1,499',
    usdPrice: '$20',
    billingCycle: 'per year',
    description:
      'High-speed SSD/cloud server hosting, HTTPS SSL security certificate, and 99.9% uptime monitoring.',
  },
  {
    id: 'admin-panel',
    title: 'Website Management Admin Panel',
    inrPrice: '₹999',
    usdPrice: '$15',
    billingCycle: 'one-time setup',
    description:
      'Secure dashboard to update text, prices, photos, products, and customer leads yourself with zero code.',
  },
  {
    id: 'cloud-storage',
    title: 'Cloud Storage Facility & Backups',
    inrPrice: '₹799',
    usdPrice: '$12',
    billingCycle: 'per year',
    description:
      'Dedicated cloud storage bucket for high-res media, PDFs, client uploads, CDN delivery, and automated backups.',
  },
];

export interface EstimatorType {
  id: string;
  label: string;
  baseInr: number;
  baseUsd: number;
  days: number;
}

export const ESTIMATOR_TYPES: EstimatorType[] = [
  { id: 'landing', label: 'Starter Website', baseInr: 1999, baseUsd: 29, days: 4 },
  { id: 'company', label: 'Business Website', baseInr: 2499, baseUsd: 39, days: 6 },
  { id: 'ecommerce', label: 'E-Commerce Store', baseInr: 2999, baseUsd: 45, days: 8 },
  { id: 'webapp', label: 'Mobile / Web App', baseInr: 3499, baseUsd: 55, days: 12 },
];

export interface EstimatorScale {
  id: string;
  label: string;
  addInr: number;
  addUsd: number;
  addDays: number;
}

export const ESTIMATOR_SCALES: EstimatorScale[] = [
  { id: 'small', label: '1–3 Pages / Screens', addInr: 0, addUsd: 0, addDays: 0 },
  { id: 'medium', label: '4–8 Pages / Screens', addInr: 500, addUsd: 8, addDays: 2 },
  { id: 'large', label: '9+ Pages / Full App', addInr: 1000, addUsd: 15, addDays: 4 },
];

export interface EstimatorAddon {
  id: string;
  label: string;
  inr: number;
  usd: number;
  days: number;
}

export const ESTIMATOR_ADDONS: EstimatorAddon[] = [
  {
    id: 'domain-hosting',
    label: 'Custom Domain (.in/.com) + Hosting + SSL (1 Year)',
    inr: 2299,
    usd: 32,
    days: 1,
  },
  { id: 'admin-panel', label: 'Website Management Admin Panel', inr: 999, usd: 15, days: 2 },
  {
    id: 'cloud-storage',
    label: 'Cloud Storage Facility & Backups (1 Year)',
    inr: 799,
    usd: 12,
    days: 1,
  },
  { id: 'payments', label: 'Payment Gateway (UPI / Razorpay / Stripe)', inr: 500, usd: 8, days: 2 },
  { id: 'seo', label: 'Technical SEO & Play Store / App Setup', inr: 300, usd: 5, days: 1 },
  { id: 'priority', label: 'Priority Express Delivery', inr: 500, usd: 8, days: -2 },
];
