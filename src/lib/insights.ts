export type Insight = {
  slug: string;
  title: string;
  date: string;
  category: string;
  summary: string;
  url: string;
  related: string[];
  image: string;
  imageAlt: string;
};

export const insights: Insight[] = [
  {
    slug: "payment-engine-multiple-products",
    title: "One Payment Backbone, Multiple SaaS Products: Inside My Payment Engine",
    date: "2026-10-04",
    category: "Product engineering",
    summary:
      "A look at the thinking behind a shared payment foundation designed to serve multiple software products through a common integration approach.",
    url: "https://portfolio.hempongroup.co.ke/posts/building-a-reusable-payment-engine-for-multiple-saas-products",
    related: ["Business Systems", "Digital Products"],
    image: "/payment-engine/cover_landscape.png",
    imageAlt: "Reusable payment engine product and integration architecture",
  },
  {
    slug: "adoyo-digital-presence",
    title: "Beyond a Website: Giving Adoyo J. & Company Advocates a Cohesive Digital Presence",
    date: "2026-10-20",
    category: "Professional services",
    summary:
      "How a legal practice’s website and supporting digital touchpoints can work together to create a clearer, more consistent experience.",
    url: "https://portfolio.hempongroup.co.ke/posts/building-adoyo-j-company-advocates-digital-presence",
    related: ["Websites"],
    image: "/adoyo-advocates/cover_landscape.png",
    imageAlt: "Adoyo J. & Company Advocates website design and digital presence",
  },
  {
    slug: "config-driven-websites",
    title: "One Foundation, Many Industries: My Config-Driven Website System",
    date: "2026-07-12",
    category: "Web platforms",
    summary:
      "An exploration of a reusable website foundation adapted for different industries through configuration and modular sections.",
    url: "https://portfolio.hempongroup.co.ke/posts/building-a-config-driven-multi-industry-website-starter-kit",
    related: ["Websites", "Digital Products"],
    image: "/projects/logistics/homepage.png",
    imageAlt: "Configurable logistics website system homepage",
  },
  {
    slug: "invoiceeasy",
    title: "InvoiceEasy: A Smarter Way to Create and Manage Invoices",
    date: "2026-09-14",
    category: "Digital products",
    summary:
      "The product thinking behind a focused invoicing workflow for customer records, billing, payment tracking and document sharing.",
    url: "https://portfolio.hempongroup.co.ke/posts/building-a-cross-platform-invoice-app-with-flutter",
    related: ["Business Systems", "Digital Products"],
    image: "/invoice-easy/cover_landscape.jpg",
    imageAlt: "InvoiceEasy mobile invoicing product screens",
  },
  {
    slug: "farmora",
    title: "Farmora: Making Everyday Farm Operations Easier to Manage",
    date: "2026-09-17",
    category: "Digital products",
    summary:
      "How livestock, inventory, sales and farm records are brought together in a practical operational workspace.",
    url: "https://portfolio.hempongroup.co.ke/posts/building-farmora-farm-management-app",
    related: ["Business Systems", "Mobile Apps"],
    image: "/farmora/cover_landscape.jpg",
    imageAlt: "Farmora farm-management product experience",
  },
  {
    slug: "landlord-ledger",
    title: "Landlord Ledger: Bringing Rental Operations Into One Clear Picture",
    date: "2026-08-09",
    category: "Digital products",
    summary:
      "A product story about connecting properties, tenants, rent, payments, arrears and maintenance in one place.",
    url: "https://portfolio.hempongroup.co.ke/posts/building-landlord-ledger-property-management-app",
    related: ["Business Systems", "Mobile Apps"],
    image: "/landlord-ledger/cover_landscape.jpg",
    imageAlt: "Landlord Ledger property management product overview",
  },
];
