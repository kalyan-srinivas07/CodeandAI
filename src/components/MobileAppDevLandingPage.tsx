"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import GetFreeAppButton from "@/components/GetFreeAppButton";
import MadInquiryForm from "@/components/MadInquiryForm";
import { madFaqs } from "@/data/mad-faqs";
import { type IndustryId } from "@/data/mad-industries";
import {
  SITE_EMAIL,
  SITE_NAME,
  SITE_PHONE,
  SITE_PHONE_DISPLAY,
  SITE_URL,
  whatsappHref,
} from "@/lib/site";

const serviceGroups: {
  id: string;
  title: string;
  summary: string;
  items: { title: string; copy: string; points: string[]; icon: ReactNode }[];
}[] = [
  {
    id: "build",
    title: "Build",
    summary: "Ship to the stores your customers already use.",
    items: [
  {
    title: "Android App Development",
    copy: "Native-quality Android apps built by experienced Android developers in Hyderabad for seamless Play Store launch.",
    points: ["Kotlin or hybrid", "Play Console setup", "Device testing"],
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85a.637.637 0 0 0-.83.22l-1.88 3.24a11.43 11.43 0 0 0-8.94 0L5.65 5.67a.643.643 0 0 0-.87-.2c-.28.18-.37.54-.22.83L6.4 9.48A8.86 8.86 0 0 0 3 16.5V18h18v-1.5c0-2.76-1.36-5.2-3.4-6.99zM7 15.25a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5zm10 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5z"
        />
      </svg>
    ),
  },
  {
    title: "iOS App Development",
    copy: "iOS app development services in Hyderabad for businesses building iPhone and iPad apps.",
    points: ["Swift or hybrid", "TestFlight builds", "Store submission"],
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M16.7 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.2-2.8.9-3.5.9s-1.8-.8-3-.8c-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7 2-1.1 2.8-2.2c.9-1.3 1.2-2.5 1.3-2.6-.1 0-2.4-.9-2.5-3.9zM14.6 6.3c.6-.8 1.1-1.9.9-3-1 .1-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.2-.5 2.9-1.4z"
        />
      </svg>
    ),
  },
  {
    title: "Cross-platform",
    copy: "One codebase for Android and iOS.",
    points: ["Flutter or React Native", "Shared interface", "One release plan"],
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.7" />
        <path d="M4 12h16M12 4c3 3.2 3 13.8 0 16M12 4c-3 3.2-3 13.8 0 16" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
    ],
  },
  {
    id: "shape",
    title: "Design and support",
    summary: "Shape the product before launch, then keep it healthy after.",
    items: [
  {
    title: "UI/UX Design",
    copy: "Interactive screens and flows by skilled app designers in Hyderabad before your app development starts.",
    points: ["Wireframes", "Clickable prototypes", "Design handoff"],
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="5" width="16" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.7" />
        <path d="M7 9h10M7 12h7M7 15h8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Custom business apps",
    copy: "Software shaped around how your team already works.",
    points: ["Workflow mapping", "Role-based access", "Integrations"],
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 18V8l8-4 8 4v10l-8 4-8-4z" fill="none" stroke="currentColor" strokeWidth="1.7" />
        <path d="M12 4v16M4 8l8 4 8-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    title: "Maintenance",
    copy: "Updates and fixes after the app is live.",
    points: ["Bug fixes", "OS updates", "New features"],
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M12 3l2.1 4.3 4.7.7-3.4 3.3.8 4.7L12 13.8 7.8 16l.8-4.7L5.2 8l4.7-.7L12 3z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
    ],
  },
];

const platformCompare = [
  {
    id: "android",
    title: "Android",
    bestFor: "Best for the widest reach across everyday phones.",
    reach: "Most phones in India and abroad",
    timeline: "One build for the Play Store",
    cost: "Lower than two native apps",
  },
  {
    id: "ios",
    title: "iOS",
    bestFor: "Best for iPhone and iPad users on the App Store.",
    reach: "People who use Apple devices",
    timeline: "One build for the App Store",
    cost: "Lower than two native apps",
  },
  {
    id: "cross",
    title: "Cross-Platform",
    bestFor: "Best when you want both stores from one build.",
    reach: "Android and iOS together",
    timeline: "Usually the fastest of the three",
    cost: "One budget instead of two",
  },
] as const;

type FeaturedCase = {
  id: string;
  featured: boolean;
  eyebrow: string;
  brand: string;
  brandMark: "dental" | "legal";
  title: string;
  href: string;
  image: string;
  imageAlt: string;
  mobileImage: string;
  mobileImageAlt: string;
  previewLabel: string;
  metrics?: { value: string; label: string }[];
  problem: string;
  solution: string;
  outcomes: string[];
  reverse: boolean;
};

const featuredCases: FeaturedCase[] = [
  {
    id: "dental",
    featured: true,
    eyebrow: "Client project · Dental · Hyderabad",
    brand: "Galaxy Dental Care",
    brandMark: "dental",
    title: "10 branches, one clinic system",
    href: "https://galaxydentalcare.in/",
    image: "/mad/mad-galaxy-dental-web.jpg",
    imageAlt: "Galaxy Dental Care clinic web application preview",
    mobileImage: "/mad/mad-galaxy-dental-app.jpg",
    mobileImageAlt: "Galaxy Dental Care mobile app preview",
    previewLabel: "Web + mobile clinic software",
    metrics: [
      { value: "10", label: "Branches" },
      { value: "HYD", label: "Hyderabad" },
      { value: "Live", label: "In production" },
    ],
    problem:
      "Multi-branch dental operations were split across locations — patients, billing, inventory, and reporting lacked one shared system.",
    solution:
      "A unified clinic platform for appointments, treatment plans, billing, inventory, and branch reporting across the Hyderabad network.",
    outcomes: [
      "10 Hyderabad branches connected on one production system",
      "Day-to-day clinic operations in one place",
      "Branch-level visibility for leadership",
    ],
    reverse: false,
  },
  {
    id: "legal",
    featured: true,
    eyebrow: "Client project · Law companies",
    brand: "JusticeHome",
    brandMark: "legal",
    title: "Advocate practice tools that stay clear",
    href: "https://justicehome.in/",
    image: "/mad/mad-justicehome-web.jpg",
    imageAlt: "JusticeHome practice web application preview",
    mobileImage: "/mad/mad-justicehome-app.jpg",
    mobileImageAlt: "JusticeHome advocate mobile app preview",
    previewLabel: "Web + mobile practice software",
    problem:
      "Case files, documents, diaries, and assignments lived across desks and chats — hard to track what was due and who owned it.",
    solution:
      "Practice software for case tracking, documents, senior diary, hearing reminders, and team assignments in one workflow.",
    outcomes: [
      "Clearer case and document visibility",
      "Senior diary and hearings in one flow",
      "Less time chasing files across desks",
    ],
    reverse: true,
  },
];

function CaseBrandMark({ mark }: { mark: "dental" | "legal" }) {
  if (mark === "dental") {
    return (
      <span className="mad-case-brand-mark mad-case-brand-mark-dental" aria-hidden="true">
        <Image
          src="/mad/galaxy-dental-mark.jpg"
          alt=""
          width={88}
          height={88}
          className="mad-case-brand-mark-image"
        />
      </span>
    );
  }

  return (
    <span className="mad-case-brand-mark mad-case-brand-mark-legal" aria-hidden="true">
      <Image
        src="/mad/justicehome-mark.jpg"
        alt=""
        width={88}
        height={88}
        className="mad-case-brand-mark-image"
      />
    </span>
  );
}

const industryGrid: {
  id: IndustryId;
  title: string;
  tone: string;
  summary: string;
  points: string[];
  icon: ReactNode;
}[] = [
  {
    id: "healthcare",
    title: "Healthcare",
    tone: "teal",
    summary: "Mobile apps that keep clinics and care teams in sync.",
    points: ["Appointments & OPD queues", "Patient updates on the go", "Care-team coordination"],
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <rect x="6" y="8" width="20" height="16" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M16 12v8M12 16h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "commerce",
    title: "Retail & Commerce",
    tone: "coral",
    summary: "Sell and fulfill faster with shopper-ready mobile flows.",
    points: ["Catalogs & carts", "Secure payments", "Order tracking"],
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M8 10h16l-1.5 12H9.5L8 10z" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M12 14v2.5M20 14v2.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "startups",
    title: "Startups & MVPs",
    tone: "gold",
    summary: "Ship a focused first release that proves the idea.",
    points: ["Lean MVP scope", "Fast demo cycles", "Ready to grow"],
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M10 22l6-14 6 14H10z" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M16 14v5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "education",
    title: "Education & EdTech",
    tone: "indigo",
    summary: "Learning apps for batches, content, and fees in one place.",
    points: ["Courses & batches", "Quizzes & progress", "Fee reminders"],
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M6 13l10-5 10 5-10 5L6 13z" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M10 15.5V21c2.2 1.4 9.8 1.4 12 0v-5.5" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
  {
    id: "real-estate",
    title: "Real Estate",
    tone: "navy",
    summary: "Help brokers and buyers move from listing to visit faster.",
    points: ["Property listings", "Lead capture", "Site-visit schedules"],
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M6 14l10-7 10 7v11H6V14z" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M13 25v-7h6v7" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
  {
    id: "logistics",
    title: "Logistics & Field",
    tone: "emerald",
    summary: "Field apps that keep dispatch, tracking, and delivery clear.",
    points: ["Live dispatch", "Route tracking", "Proof of delivery"],
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M5 18h14v5H5zM19 14h6l3 4v5h-9v-9z" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="10" cy="24" r="2" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="23" cy="24" r="2" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
  {
    id: "business",
    title: "Internal Business",
    tone: "slate",
    summary: "Internal tools that replace chats and spreadsheets.",
    points: ["Approvals & tasks", "Team dashboards", "Ops workflows"],
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <rect x="6" y="8" width="20" height="16" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M10 20V14M16 20v-8M22 20v-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
];

function openConsultationForIndustry(industryId: IndustryId) {
  const url = new URL(window.location.href);
  url.searchParams.set("industry", industryId);
  url.hash = "quote";
  window.history.pushState({}, "", `${url.pathname}?${url.searchParams.toString()}#quote`);
  window.dispatchEvent(new CustomEvent("mad-industry-selected", { detail: industryId }));

  document.getElementById("quote")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

const testimonials = [
  {
    id: "galaxy",
    quote:
      "Our clinic management system changed how we run day to day — patients, billing, inventory, and reports in one place. The team understood dental operations and delivered software we actually use.",
    name: "Dr. Sudhakar Rao Malapati",
    designation: "Founder & Oral and Maxillofacial Surgeon",
    organization: "Galaxy Dental Care",
    context: "10-branch dental network · Hyderabad",
    takeaway: "Clinic network system",
    href: "https://galaxydentalcare.in/",
    featured: true,
  },
  {
    id: "justice",
    quote:
      "JusticeHome gave our advocates a clear way to manage cases, documents, internal communication, and the senior diary. We can see assignments and events without chasing files across desks.",
    name: "B. Shashidhar",
    designation: "Founder-Director & Advocate",
    organization: "JusticeHome",
    context: "Advocate practice · Hyderabad",
    takeaway: "Legal practice system",
    href: "https://justicehome.in/",
    featured: false,
  },
];

const techCategories: {
  id: string;
  title: string;
  blurb: string;
  items: { name: string; icon: ReactNode }[];
}[] = [
  {
    id: "mobile",
    title: "Mobile Development",
    blurb: "Native and cross-platform stacks we use to ship Android and iOS apps.",
    items: [
      {
        name: "Flutter",
        icon: (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M14.2 3.2H8.6L3 8.8l2.8 2.8 11.2-8.4H14.2z" fill="#46D1FD" />
            <path d="M14.2 12.4H8.6l-2.8 2.8 2.8 2.8 8.4-5.6h-2.8z" fill="#46D1FD" />
            <path d="M8.6 21l2.8-2.8 2.8 2.8H8.6z" fill="#01579B" />
            <path d="M11.4 18.2l2.8-2.8 2.8 2.8-2.8 2.8-2.8-2.8z" fill="#027DFD" />
          </svg>
        ),
      },
      {
        name: "React Native",
        icon: (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
            <ellipse cx="12" cy="12" rx="9" ry="3.6" fill="none" stroke="#61DAFB" strokeWidth="1.4" />
            <ellipse
              cx="12"
              cy="12"
              rx="9"
              ry="3.6"
              fill="none"
              stroke="#61DAFB"
              strokeWidth="1.4"
              transform="rotate(60 12 12)"
            />
            <ellipse
              cx="12"
              cy="12"
              rx="9"
              ry="3.6"
              fill="none"
              stroke="#61DAFB"
              strokeWidth="1.4"
              transform="rotate(120 12 12)"
            />
          </svg>
        ),
      },
      {
        name: "Kotlin",
        icon: (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 4h8.4L4 12.4V4z" fill="#7F52FF" />
            <path d="M12.4 4L4 12.4 4 20l8.2-8.2L20 4h-7.6z" fill="#C711E1" />
            <path d="M4 20l8.2-8.2L20 20H4z" fill="#E24462" />
          </svg>
        ),
      },
      {
        name: "Swift",
        icon: (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#F05138" />
            <path
              d="M16.8 16.6c-1.5 1.4-3.5 2.2-5.5 2.1-2.4-.1-4.5-1.4-5.6-3.4 1.3.9 2.8 1.4 4.3 1.4 1.8 0 3.5-.6 4.8-1.8.1-.1.6-.6.8-.8-1.7 1-3.7 1.2-5.6.6 2.2-.3 4.2-1.5 5.5-3.4.6-.8 1-1.7 1.2-2.7-1.3 1.5-3 2.6-4.9 3.1-.1 0-.9.2-1.3.2 2.1-1.3 3.6-3.3 4.1-5.7-.1.1-.3.3-.4.4-1.7 1.8-3.7 3.3-5.9 4.4-1.3.6-2.6 1-4 1.1 2.4-1.5 4.5-3.4 6.1-5.7.8-1.1 1.4-2.3 1.8-3.6-2.1 1.5-3.9 3.4-5.3 5.5C5.4 9.5 4.5 11 4 12.6c2.2-1.4 5.1-3.8 6.8-5.5-1.6 2.4-3.8 4.4-6.3 5.8-.4.2-.6.4-.9.6 3.2 3.7 8.1 5.6 12.7 4.7.5-.1 1.4-.4 1.9-.7.4-.2.8-.4 1.1-.7-.6.1-1.2.1-1.5.1z"
              fill="#fff"
            />
          </svg>
        ),
      },
    ],
  },
  {
    id: "backend",
    title: "Backend & Cloud",
    blurb: "APIs, data, and cloud services that keep apps reliable after launch.",
    items: [
      {
        name: "Node.js",
        icon: (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M12 2.4l8.2 4.7v9.5L12 21.4l-8.2-4.8V7.1L12 2.4z"
              fill="none"
              stroke="#539E43"
              strokeWidth="1.6"
            />
            <path
              d="M10.2 9.2c0-.9.7-1.5 2-1.5 1.1 0 1.8.5 2.1 1.3l-1.2.5c-.2-.4-.5-.6-.9-.6-.5 0-.8.2-.8.6 0 .4.3.6 1 .8l.5.2c1.2.4 1.8 1 1.8 2.1 0 1.2-.9 1.9-2.3 1.9-1.4 0-2.3-.7-2.5-1.7l1.3-.5c.2.6.6.9 1.2.9.5 0 .9-.3.9-.7 0-.4-.2-.6-.9-.8l-.5-.2c-1.2-.4-1.7-1-1.7-2.1z"
              fill="#539E43"
            />
          </svg>
        ),
      },
      {
        name: "Firebase",
        icon: (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6.8 17.8L9.1 4.6c.1-.6.9-.8 1.3-.3l2.4 2.9-5.9 10.6z" fill="#FFA000" />
            <path d="M6.8 17.8l1.5-9.3L15.4 17.8H6.8z" fill="#F57C00" />
            <path d="M6.8 17.8l8.6 0 2.1-1.2c.5-.3.5-1 0-1.3L12.8 7.2 6.8 17.8z" fill="#FFCA28" />
            <path d="M9.1 4.6L7.4 8.5l1.7-1.2 2.4-2.9c-.4-.5-1.2-.4-1.3.2z" fill="#DD2C00" />
          </svg>
        ),
      },
      {
        name: "AWS",
        icon: (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M6.8 14.8c.3.2.7.2 1 .1 1.5-.8 3.4-1.4 5.3-1.4 1.4 0 3 .3 4.4.9.3.1.6 0 .8-.2.2-.2.2-.5 0-.7-1.1-1.3-3.6-2.1-5.3-2.1-2.3 0-4.5.7-6.1 1.9-.1.1-.2.3-.2.4 0 .1 0 .2.1.3v.8z"
              fill="#FF9900"
            />
            <path
              d="M17.4 13.2c-.2-.2-.5-.2-.7 0l-.5.4c-.1.1-.1.3 0 .4.9.8 1.1 1.5.4 2.1-.2.2-.2.4 0 .6l.4.3c.2.1.4.1.6-.1 1.4-1.3 1.1-2.7-.2-3.7z"
              fill="#252F3E"
            />
            <path
              d="M8.2 8.4h1.3l1.1 4.2h.1l1.4-4.2H13l-2.1 5.6H9.6L8.2 8.4zm6.3 0h2.4c1.1 0 1.9.3 2.4.8.4.4.6 1 .6 1.7 0 .8-.3 1.4-.8 1.9-.6.5-1.4.8-2.5.8h-1V14h-1.1V8.4zm1.1 1v2.3h.9c.7 0 1.2-.1 1.5-.4.3-.3.5-.7.5-1.2 0-.5-.2-.8-.5-1-.3-.2-.8-.3-1.4-.3h-1z"
              fill="#252F3E"
            />
          </svg>
        ),
      },
    ],
  },
  {
    id: "web",
    title: "Web Platforms",
    blurb: "Product sites and admin experiences that sit beside the mobile apps.",
    items: [
      {
        name: "Next.js",
        icon: (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="9.2" fill="#111" />
            <path
              d="M13.4 7.4h1.4v6.5c0 2-1.1 3.2-3.1 3.2-1.1 0-1.9-.4-2.5-1l.9-1c.4.4.9.7 1.5.7.9 0 1.4-.6 1.4-1.7V7.4h.4z"
              fill="#fff"
            />
            <path d="M8.2 16.6l7.8-9.2h1.5L9.7 16.6H8.2z" fill="#fff" />
          </svg>
        ),
      },
    ],
  },
];

const trustItems = [
  "Galaxy Dental Care",
  "JusticeHome",
  "Android",
  "iOS",
  "Flutter",
  "React Native",
];

const processSteps = [
  {
    step: "01",
    tone: "discover",
    title: "Discover",
    outcome: "Requirement scoping",
    copy: "We clarify goals, users, and must-haves — you get a clear scope and estimate before build starts.",
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="14" cy="14" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M20 20l6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M11 14h6M14 11v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    step: "02",
    tone: "design",
    title: "Design",
    outcome: "Interactive UI/UX screens",
    copy: "Flows and clickable screens shaped around real workflows — you review and approve before development.",
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <rect x="6" y="7" width="20" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M10 12h12M10 16h8M10 20h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    step: "03",
    tone: "build",
    title: "Build",
    outcome: "Sprint builds with testing",
    copy: "Android, iOS, or cross-platform delivery in short sprints — demos, QA, and working builds every cycle.",
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path
          d="M8 22V10l8-4 8 4v12l-8 4-8-4z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M16 6v20M8 10l8 4 8-4" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
  {
    step: "04",
    tone: "launch",
    title: "Launch",
    outcome: "Store launch + support",
    copy: "Play Store and App Store release, handoff, and post-launch support so your app stays stable after go-live.",
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path
          d="M8 22l8-14 8 14H8z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M16 12v6M16 21.5v.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
] as const;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/mobile-application-development#webpage`,
      url: `${SITE_URL}/mobile-application-development`,
      name: `Mobile App Development Company in Hyderabad · ${SITE_NAME}`,
      description:
        "CodeAI Cloud builds custom Android, iOS, and cross-platform mobile apps in Hyderabad — healthcare, dental, legal, and business applications.",
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/mobile-application-development#faq`,
      mainEntity: madFaqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  ],
};

const heroPlatforms = [
  {
    label: "Android",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85a.637.637 0 0 0-.83.22l-1.88 3.24a11.43 11.43 0 0 0-8.94 0L5.65 5.67a.643.643 0 0 0-.87-.2c-.28.18-.37.54-.22.83L6.4 9.48A8.86 8.86 0 0 0 3 16.5V18h18v-1.5c0-2.76-1.36-5.2-3.4-6.99zM7 15.25a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5zm10 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5z"
        />
      </svg>
    ),
  },
  {
    label: "iOS",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M16.7 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.2-2.8.9-3.5.9s-1.8-.8-3-.8c-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7 2-1.1 2.8-2.2c.9-1.3 1.2-2.5 1.3-2.6-.1 0-2.4-.9-2.5-3.9zM14.6 6.3c.6-.8 1.1-1.9.9-3-1 .1-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.2-.5 2.9-1.4z"
        />
      </svg>
    ),
  },
  {
    label: "Cross-platform",
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="14" fill="currentColor" opacity="0.14" />
        <circle cx="24" cy="24" r="14" fill="none" stroke="currentColor" strokeWidth="2.2" />
        <path
          d="M10 24h28M24 10c4.5 4.8 4.5 23.2 0 28M24 10c-4.5 4.8-4.5 23.2 0 28"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <rect x="20" y="18" width="8" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
] as const;

function HeroPlatformIcons() {
  return (
    <ul className="mad-hero-icons" aria-label="Platforms we build for">
      {heroPlatforms.map((item) => (
        <li
          key={item.label}
          className={`mad-hero-icon-card mad-hero-icon-card-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
        >
          <span className="mad-hero-icon-mark">{item.icon}</span>
          <span className="mad-hero-icon-label">{item.label}</span>
        </li>
      ))}
    </ul>
  );
}

export default function MobileAppDevLandingPage() {
  return (
    <div className="mad-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="mad-hero" aria-labelledby="mad-hero-heading">
        <div className="mad-shell mad-hero-frame">
          <div className="mad-hero-grid">
            <div className="mad-hero-copy">
              <h1 id="mad-hero-heading">
                <span className="mad-hero-title-main">Mobile App Development Company</span>
                <span className="mad-hero-title-place">in Hyderabad</span>
              </h1>
              <p className="mad-hero-lead">
                <strong>CodeAI Cloud</strong> is a mobile app development company in Hyderabad
                building custom Android, iOS and cross-platform apps for startups and businesses.
              </p>

              <HeroPlatformIcons />

              <div className="mad-hero-highlights">
                <a href="#dental" className="mad-hero-highlight mad-hero-highlight-featured mad-hero-highlight-dental">
                  <span className="mad-hero-highlight-pill">Featured client</span>
                  <span className="mad-hero-highlight-top">
                    <CaseBrandMark mark="dental" />
                    <span className="mad-hero-highlight-label">
                      Client project · Dental · Hyderabad
                    </span>
                  </span>
                  <strong>Galaxy Dental Care</strong>
                  <span className="mad-hero-highlight-copy">
                    10-branch clinic software — patients, billing, inventory, and reporting in one
                    system.
                  </span>
                </a>
                <a href="#legal" className="mad-hero-highlight mad-hero-highlight-featured mad-hero-highlight-legal">
                  <span className="mad-hero-highlight-pill">Featured client</span>
                  <span className="mad-hero-highlight-top">
                    <CaseBrandMark mark="legal" />
                    <span className="mad-hero-highlight-label">Client project · Law companies</span>
                  </span>
                  <strong>JusticeHome</strong>
                  <span className="mad-hero-highlight-copy">
                    Advocate practice apps — cases, documents, and diary.
                  </span>
                </a>
              </div>
            </div>

            <div className="mad-hero-form-wrap scroll-mt-24">
              <MadInquiryForm />
            </div>
          </div>

          <div className="mad-hero-proof" aria-label="Clients, platforms, and contact">
            <a
              href="https://galaxydentalcare.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="mad-proof-chip mad-proof-chip-featured"
            >
              Galaxy Dental Care · 10 branches
            </a>
            {trustItems
              .filter((item) => item !== "Galaxy Dental Care")
              .map((item) => (
                <span key={item} className="mad-proof-chip">
                  {item}
                </span>
              ))}
            <a href={`tel:${SITE_PHONE}`} className="mad-proof-chip mad-proof-chip-cta mad-proof-chip-call">
              Call {SITE_PHONE_DISPLAY}
            </a>
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="mad-proof-chip mad-proof-chip-cta"
            >
              WhatsApp
            </a>
          </div>
        </div>
        <div className="india-flag-band mad-hero-band" aria-hidden="true" />
      </section>

      <section className="mad-section mad-services scroll-mt-24" id="services" aria-labelledby="mad-services-heading">
        <div className="mad-shell">
          <div className="mad-section-head">
            <p className="mad-eyebrow mad-eyebrow-on-dark">What we deliver</p>
            <h2 id="mad-services-heading">End-to-end mobile application development</h2>
            <p>
              Our <strong>mobile app developers</strong> work across the complete application
              lifecycle, from planning and UI/UX design to development, testing, app store launch
              and ongoing support. We provide Android, iOS and cross-platform development based on
              your project requirements.
            </p>
          </div>

          <div className="mad-service-groups">
            {serviceGroups.map((group) => (
              <section
                key={group.id}
                className="mad-service-group"
                aria-labelledby={`mad-service-${group.id}`}
              >
                <header className="mad-service-group-head">
                  <h3 id={`mad-service-${group.id}`}>{group.title}</h3>
                  <p>{group.summary}</p>
                </header>
                <ul className="mad-service-grid">
                  {group.items.map((service) => (
                    <li
                      key={service.title}
                      className={`mad-service-card${
                        service.title.startsWith("Android")
                          ? " mad-service-card-android"
                          : service.title.startsWith("iOS")
                            ? " mad-service-card-ios"
                            : ""
                      }`}
                    >
                      <div className="mad-service-card-top">
                        <span className="mad-service-icon" aria-hidden="true">
                          {service.icon}
                        </span>
                        <h4>{service.title}</h4>
                      </div>
                      <p>{service.copy}</p>
                      <ul className="mad-service-points">
                        {service.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <div className="mad-platform-compare" aria-labelledby="mad-platform-heading">
            <div className="mad-platform-compare-head">
              <p className="mad-eyebrow">Choose your path</p>
              <h3 id="mad-platform-heading">Pick the platform for your first release</h3>
              <p>
                Android covers the most phones. iOS reaches App Store users. A shared build is the
                faster way to launch on both.
              </p>
            </div>
            <ul className="mad-platform-cards">
              {platformCompare.map((item) => (
                <li key={item.id} className={`mad-platform-card mad-platform-card-${item.id}`}>
                  {item.id === "android" ? (
                    <span className="mad-platform-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path
                          fill="currentColor"
                          d="M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85a.637.637 0 0 0-.83.22l-1.88 3.24a11.43 11.43 0 0 0-8.94 0L5.65 5.67a.643.643 0 0 0-.87-.2c-.28.18-.37.54-.22.83L6.4 9.48A8.86 8.86 0 0 0 3 16.5V18h18v-1.5c0-2.76-1.36-5.2-3.4-6.99zM7 15.25a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5zm10 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5z"
                        />
                      </svg>
                    </span>
                  ) : null}
                  {item.id === "ios" ? (
                    <span className="mad-platform-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path
                          fill="currentColor"
                          d="M16.7 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.2-2.8.9-3.5.9s-1.8-.8-3-.8c-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7 2-1.1 2.8-2.2c.9-1.3 1.2-2.5 1.3-2.6-.1 0-2.4-.9-2.5-3.9zM14.6 6.3c.6-.8 1.1-1.9.9-3-1 .1-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.2-.5 2.9-1.4z"
                        />
                      </svg>
                    </span>
                  ) : null}
                  <h4 className="mad-platform-name">{item.title}</h4>
                  <p className="mad-platform-lead">{item.bestFor}</p>
                  <dl className="mad-platform-facts">
                    <div>
                      <dt>Reach</dt>
                      <dd>{item.reach}</dd>
                    </div>
                    <div>
                      <dt>Timeline</dt>
                      <dd>{item.timeline}</dd>
                    </div>
                    <div>
                      <dt>Cost</dt>
                      <dd>{item.cost}</dd>
                    </div>
                  </dl>
                </li>
              ))}
            </ul>
            <div className="mad-platform-action">
              <p>Not sure which path fits? Share the idea and we will recommend one.</p>
              <GetFreeAppButton className="mad-btn mad-btn-solid">
                Start Your App Project
              </GetFreeAppButton>
            </div>
          </div>
        </div>
      </section>

      <section className="mad-cases scroll-mt-24" id="work" aria-label="Featured client work">
        {featuredCases.map((item) => (
          <article
            key={item.id}
            id={item.id}
            className={`mad-case${item.featured ? " mad-case-featured" : ""}${item.reverse ? " mad-case-reverse" : ""}`}
          >
            <div className="mad-shell mad-case-grid">
              <div className={`mad-case-media mad-case-media-${item.id}`}>
                <div className="mad-case-media-chrome">
                  <span className="mad-case-badge">
                    {item.featured ? "Featured client" : "Client project"}
                  </span>
                  <span className="mad-case-preview-label">{item.previewLabel}</span>
                </div>
                <div className="mad-case-pair">
                  <div className="mad-case-pair-web">
                    <span className="mad-case-device-bar" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                    <div className="mad-case-device-screen">
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes="(max-width: 900px) 92vw, 560px"
                        className="mad-case-image"
                        quality={72}
                        priority={item.featured}
                      />
                    </div>
                  </div>
                  <div className="mad-case-pair-mobile">
                    <div className="mad-case-device-screen mad-case-device-screen-mobile">
                      <Image
                        src={item.mobileImage}
                        alt={item.mobileImageAlt}
                        fill
                        sizes="(max-width: 900px) 34vw, 220px"
                        className="mad-case-image"
                        quality={70}
                        priority={item.featured}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mad-case-copy">
                <p className="mad-eyebrow mad-eyebrow-mark">
                  <CaseBrandMark mark={item.brandMark} />
                  <span>{item.eyebrow}</span>
                </p>
                <div className="mad-case-brand">
                  <div>
                    <p className="mad-case-brand-name">{item.brand}</p>
                    <h2>{item.title}</h2>
                  </div>
                </div>

                {item.metrics ? (
                  <ul className="mad-case-metrics" aria-label={`${item.brand} highlights`}>
                    {item.metrics.map((metric) => (
                      <li key={metric.label}>
                        <strong>{metric.value}</strong>
                        <span>{metric.label}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                <div className="mad-case-story">
                  <div>
                    <p className="mad-case-story-label">Problem</p>
                    <p>{item.problem}</p>
                  </div>
                  <div>
                    <p className="mad-case-story-label">Solution</p>
                    <p>{item.solution}</p>
                  </div>
                  <div>
                    <p className="mad-case-story-label">Key outcomes</p>
                    <ul className="mad-case-outcomes">
                      {item.outcomes.map((outcome) => (
                        <li key={outcome}>{outcome}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="mad-section mad-intro scroll-mt-24" id="process" aria-labelledby="mad-intro-heading">
        <div className="mad-shell">
          <div className="mad-intro-head">
            <p className="mad-eyebrow">How we work</p>
            <h2 id="mad-intro-heading">Software shaped around how your business runs</h2>
            <p className="mad-intro-lead">
              Businesses comparing{" "}
              <strong className="mad-text-gold">app development companies in Hyderabad</strong>{" "}
              should look for a clear development process, transparent project scope and reliable
              post-launch support. At CodeAI Cloud, we follow a structured approach with regular
              project demos, clear milestones and solutions designed around your business
              requirements. Our work includes projects for Galaxy Dental Care and JusticeHome.
            </p>
          </div>

          <div className="mad-process-board">
            <div className="mad-process-board-head">
              <p className="mad-process-board-kicker">Step-by-step delivery</p>
              <h3 className="mad-process-board-title">Idea → Design → Build → Launch</h3>
            </div>
            <ol className="mad-process">
              {processSteps.map((item, index) => (
                <li key={item.step} className={`mad-process-item mad-process-${item.tone}`}>
                  <div className="mad-process-node" aria-hidden="true">
                    <span className="mad-process-icon">{item.icon}</span>
                    <span className="mad-process-badge">{item.step}</span>
                    {index < processSteps.length - 1 ? (
                      <span className="mad-process-connector" />
                    ) : null}
                  </div>
                  <div className="mad-process-body">
                    <span className="mad-process-step">Step {item.step}</span>
                    <h3>{item.title}</h3>
                    <p className="mad-process-outcome">{item.outcome}</p>
                    <p>{item.copy}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="mad-section mad-industry-grid-section" aria-labelledby="mad-industries-heading">
        <div className="mad-shell">
          <div className="mad-industry-board">
            <div className="mad-section-head mad-section-head-light mad-industry-board-head">
              <p className="mad-eyebrow">More industries</p>
              <h2 id="mad-industries-heading">Mobile apps for more industries</h2>
              <p>
                Beyond dental and law, we build Android, iOS, and cross-platform apps for clinics,
                commerce, startups, education, property, logistics, and internal teams — tap a
                vertical to start a consultation aimed at that industry.
              </p>
            </div>

            <ul className="mad-industry-grid">
              {industryGrid.map((item) => (
                <li key={item.id} id={item.id}>
                  <a
                    href={`?industry=${item.id}#quote`}
                    className={`mad-industry-tile mad-industry-${item.tone}`}
                    onClick={(event) => {
                      event.preventDefault();
                      openConsultationForIndustry(item.id);
                    }}
                  >
                    <span className="mad-industry-tile-visual" aria-hidden="true">
                      <span className="mad-industry-tile-glow" />
                      <span className="mad-industry-tile-icon">{item.icon}</span>
                    </span>
                    <span className="mad-industry-tile-copy">
                      <strong>{item.title}</strong>
                      <span className="mad-industry-tile-summary">{item.summary}</span>
                      <span className="mad-industry-tile-points">
                        {item.points.map((point) => (
                          <span key={point}>{point}</span>
                        ))}
                      </span>
                      <span className="mad-industry-tile-cta">Get a free estimate →</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        className="mad-section mad-testimonials scroll-mt-24"
        id="testimonials"
        aria-labelledby="mad-testimonials-heading"
      >
        <div className="mad-shell">
          <div className="mad-section-head mad-section-head-light">
            <p className="mad-eyebrow">Social proof</p>
            <h2 id="mad-testimonials-heading">What clients say after their apps ship</h2>
            <p>
              Feedback from the people who run the systems — named partners, clear roles, and the
              workflows they use every day.
            </p>
          </div>
          <ul className="mad-testimonial-grid">
            {testimonials.map((item) => {
              const initials = item.name
                .split(/\s+/)
                .filter((part) => /^[A-Za-z]/.test(part) && !/^Dr\.?$/i.test(part))
                .slice(0, 2)
                .map((part) => part[0])
                .join("")
                .toUpperCase();

              return (
                <li key={item.id}>
                  <figure
                    className={
                      item.featured
                        ? "mad-testimonial-card mad-testimonial-featured"
                        : "mad-testimonial-card"
                    }
                  >
                    <div className="mad-testimonial-card-top">
                      <span className="mad-testimonial-takeaway">{item.takeaway}</span>
                      {item.featured ? (
                        <span className="mad-testimonial-kicker">Client project</span>
                      ) : null}
                    </div>
                    <blockquote>
                      <p>“{item.quote}”</p>
                    </blockquote>
                    <figcaption className="mad-testimonial-person">
                      <span className="mad-testimonial-avatar" aria-hidden="true">
                        {initials}
                      </span>
                      <span className="mad-testimonial-meta">
                        <strong>{item.name}</strong>
                        <span>{item.designation}</span>
                        <a href={item.href} target="_blank" rel="noopener noreferrer">
                          {item.organization}
                        </a>
                        <span className="mad-testimonial-context">{item.context}</span>
                      </span>
                    </figcaption>
                  </figure>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="mad-section mad-tech" aria-labelledby="mad-tech-heading">
        <div className="mad-shell">
          <div className="mad-section-head mad-section-head-light">
            <p className="mad-eyebrow">Stack</p>
            <h2 id="mad-tech-heading">Technology stack for mobile and cloud apps</h2>
            <p>
              Tools we use across the app lifecycle — grouped so you can see the mobile, backend,
              and web pieces at a glance.
            </p>
          </div>
          <div className="mad-tech-categories">
            {techCategories.map((category) => (
              <section
                key={category.id}
                className="mad-tech-category"
                aria-labelledby={`mad-tech-${category.id}`}
              >
                <div className="mad-tech-category-head">
                  <h3 id={`mad-tech-${category.id}`}>{category.title}</h3>
                  <p>{category.blurb}</p>
                </div>
                <ul className="mad-tech-badges">
                  {category.items.map((item) => (
                    <li key={item.name}>
                      <span className="mad-tech-icon" aria-hidden="true">
                        {item.icon}
                      </span>
                      <span>{item.name}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="mad-section mad-faq scroll-mt-24" id="faq" aria-labelledby="mad-faq-heading">
        <div className="mad-shell mad-faq-layout">
          <div className="mad-faq-intro">
            <p className="mad-eyebrow">FAQ</p>
            <h2 id="mad-faq-heading">Mobile app development FAQs</h2>
            <p>
              Clear answers on cost, timelines, ownership, store launch, integrations, and
              support.
            </p>
          </div>
          <div className="mad-faq-list">
            {madFaqs.map((item, index) => (
              <details
                key={item.q}
                className="mad-faq-item"
                open={index === 0}
                name="mad-faq"
              >
                <summary>
                  <span className="mad-faq-question">{item.q}</span>
                  <span className="mad-faq-icon" aria-hidden="true" />
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="mad-section mad-bottom-cta scroll-mt-24"
        aria-labelledby="mad-bottom-heading"
      >
        <div className="mad-shell mad-bottom-panel">
          <div className="mad-bottom-copy">
            <p className="mad-eyebrow mad-eyebrow-on-dark">Next step</p>
            <h2 id="mad-bottom-heading">Discuss your mobile app requirements</h2>
            <p>
              Share your idea, target audience and must-have features. Our team will help you
              understand the suitable platform, project scope and next steps for your mobile
              application.
            </p>
            <GetFreeAppButton className="mad-btn mad-btn-cta-primary" />
          </div>

          <div className="mad-bottom-contact" aria-label="Direct contact options">
            <p className="mad-bottom-contact-label">Or reach us directly</p>
            <ul className="mad-bottom-contact-list">
              <li>
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mad-bottom-contact-link"
                >
                  <span className="mad-bottom-contact-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path
                        d="M12 3.2c-4.8 0-8.7 3.8-8.7 8.5 0 1.5.4 2.9 1.1 4.1L3.2 20.8l5.2-1.4c1.2.6 2.5 1 3.9 1 4.8 0 8.7-3.8 8.7-8.5S16.8 3.2 12 3.2z"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      />
                      <path
                        d="M9.2 9.1c.2-.5.4-.5.6-.5h.5c.2 0 .4 0 .5.4l.7 1.7c.1.2 0 .4-.1.5l-.4.4c-.1.1-.2.3 0 .5.3.5 1 1.3 1.9 1.9.4.3.7.2.9 0l.5-.6c.1-.2.4-.2.6-.1l1.7.7c.2.1.4.3.3.6v.5c0 .2 0 .4-.2.6-.4.5-1.1.8-1.8.8-1.7 0-4.1-1.4-5.6-3.2-1.1-1.3-1.5-2.7-1.5-3.7 0-.7.3-1.4.8-1.8z"
                        fill="currentColor"
                      />
                    </svg>
                  </span>
                  <span>
                    <strong>WhatsApp</strong>
                    <span>Chat with the team</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE_EMAIL}`} className="mad-bottom-contact-link">
                  <span className="mad-bottom-contact-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <rect
                        x="3.5"
                        y="5.5"
                        width="17"
                        height="13"
                        rx="2"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      />
                      <path
                        d="M4.2 7.2L12 12.4l7.8-5.2"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  <span>
                    <strong>Email</strong>
                    <span>{SITE_EMAIL}</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={`tel:${SITE_PHONE}`} className="mad-bottom-contact-link">
                  <span className="mad-bottom-contact-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path
                        d="M8.2 4.8h2.3l1 3.2-1.5 1c.8 1.5 2 2.7 3.5 3.5l1-1.5 3.2 1v2.3c0 .6-.4 1.1-1 1.2-6.2.9-11.3-4.2-10.4-10.4.1-.6.6-1 1.2-1.1.2 0 .5 0 .7.1z"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span>
                    <strong>Call</strong>
                    <span>{SITE_PHONE_DISPLAY}</span>
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <div className="mad-sticky-cta" aria-label="Quick actions">
        <a href={whatsappHref()} target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>
        <a href={`tel:${SITE_PHONE}`}>Call</a>
      </div>

    </div>
  );
}
