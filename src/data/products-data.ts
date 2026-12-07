export interface ProductShowcaseSlot {
  id: string;
  slotNumber: string;
  statusLabel: string;
  titlePlaceholder: string;
  categoryPlaceholder: string;
  summaryPlaceholder: string;
  featureSlots: string[];
  previewImage: string;
  previewAlt: string;
  demoLinkLabel: string;
  ctaHref: string;
}

export interface ExternalNavLink {
  label: string;
  href: string;
}

export const PRODUCTS_PAGE_COPY = {
  eyebrow: "10xDS Products & Capabilities",
  headlineTop: "10xDS Digital",
  headlineAccent: "Solutions & Products.",
  intro:
    "Explore Exponential Digital Solutions (10xDS) services, industry & functional solutions, and extensible product showcase slots.",
  placeholderBanner:
    "Product Showcase Slots: Specific 10xDS product names, screenshots, and demonstrations will be added to the reserved slots below when provided.",
};

export const ABOUT_10XDS = {
  heading: "About 10xDS",
  description:
    "Exponential Digital Solutions (10xDS) is a new age organization where traditional consulting converges with digital technologies and innovative solutions. We are committed towards partnering with clients to help them realize their most important goals by harnessing a blend of automation, analytics, AI and all that’s “New” in the emerging exponential technologies.",
  linkLabel: "Read More About 10xDS",
  href: "https://www.10xds.com/about-us/",
};

export const SERVICES_10XDS: ExternalNavLink[] = [
  { label: "AAA", href: "https://www.10xds.com/services/automation-analytics-ai/" },
  {
    label: "Intelligent Automation",
    href: "https://www.10xds.com/rpa-intelligent-automation/",
  },
  { label: "Analytics", href: "https://www.10xds.com/analytics/" },
  {
    label: "Artificial Intelligence",
    href: "https://www.10xds.com/artificial-intelligence/",
  },
  {
    label: "Cybersecurity and IT Risk Assurance",
    href: "https://www.10xds.com/cybersecurity-and-it-risk-assurance/",
  },
  {
    label: "Innovation and Incubation",
    href: "https://www.10xds.com/innovation-and-incubation/",
  },
];

export const SOLUTIONS_INDUSTRIES_10XDS: ExternalNavLink[] = [
  {
    label: "Banking and Financial Services",
    href: "https://www.10xds.com/solutions/banking-financial-services-automation/",
  },
  {
    label: "Insurance",
    href: "https://www.10xds.com/solutions/automation-insurance/",
  },
  { label: "Telecom", href: "https://www.10xds.com/solutions/automation-telecom/" },
  {
    label: "Healthcare",
    href: "https://www.10xds.com/solutions/automation-in-healthcare/",
  },
];

export const SOLUTIONS_FUNCTIONS_10XDS: ExternalNavLink[] = [
  {
    label: "Customer Service",
    href: "https://www.10xds.com/solutions/customer-service-automation/",
  },
  {
    label: "Finance and Accounting",
    href: "https://www.10xds.com/solutions/finance-accounting-automation/",
  },
  {
    label: "IT Operations",
    href: "https://www.10xds.com/solutions/it-operations-automation/",
  },
  {
    label: "Operations",
    href: "https://www.10xds.com/solutions/business-process-automation/",
  },
  {
    label: "Human Resources",
    href: "https://www.10xds.com/solutions/human-resources-automation/",
  },
];

export const PRODUCT_SLOTS: ProductShowcaseSlot[] = [
  {
    id: "product-slot-01",
    slotNumber: "01",
    statusLabel: "Details Coming Soon",
    titlePlaceholder: "10xDS Product Slot 01",
    categoryPlaceholder: "Category / Solution Area (To Be Added)",
    summaryPlaceholder:
      "Reserved space for official product overview, problem statement, and primary value proposition.",
    featureSlots: [
      "Core capability placeholder 01",
      "Core capability placeholder 02",
      "Core capability placeholder 03",
      "Integration & deployment notes placeholder",
    ],
    previewImage: "/images/hero-misty-highlands.jpg",
    previewAlt: "Placeholder visual frame for 10xDS Product Slot 01",
    demoLinkLabel: "Demo & Documentation Link (Pending)",
    ctaHref: "/contact",
  },
  {
    id: "product-slot-02",
    slotNumber: "02",
    statusLabel: "Details Coming Soon",
    titlePlaceholder: "10xDS Product Slot 02",
    categoryPlaceholder: "Category / Solution Area (To Be Added)",
    summaryPlaceholder:
      "Reserved space for official product overview, architecture highlights, and demonstration walkthrough.",
    featureSlots: [
      "Core capability placeholder 01",
      "Core capability placeholder 02",
      "Core capability placeholder 03",
      "Screenshot & interactive preview slot",
    ],
    previewImage: "/images/intro-plantation-landscape.jpg",
    previewAlt: "Placeholder visual frame for 10xDS Product Slot 02",
    demoLinkLabel: "Demo & Documentation Link (Pending)",
    ctaHref: "/contact",
  },
  {
    id: "product-slot-03",
    slotNumber: "03",
    statusLabel: "Details Coming Soon",
    titlePlaceholder: "10xDS Product Slot 03",
    categoryPlaceholder: "Category / Solution Area (To Be Added)",
    summaryPlaceholder:
      "Reserved space for official product overview, supported workflows, and enterprise enquiry actions.",
    featureSlots: [
      "Core capability placeholder 01",
      "Core capability placeholder 02",
      "Core capability placeholder 03",
      "Live walkthrough link placeholder",
    ],
    previewImage: "/images/Gemini_Generated_Image_xs5xgcxs5xgcxs5x (4).png",
    previewAlt: "Placeholder visual frame for 10xDS Product Slot 03",
    demoLinkLabel: "Demo & Documentation Link (Pending)",
    ctaHref: "/contact",
  },
];
