export type ServiceExample = {
  title: string;
  context: string;
  image: string;
  imageAlt: string;
};

export type ServiceDefinition = {
  slug: string;
  name: string;
  eyebrow: string;
  headline: string;
  summary: string;
  fit: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  outcomes: string[];
  deliverables: string[];
  approach: string[];
  related: string[];
  examples: ServiceExample[];
};

export const services: ServiceDefinition[] = [
  {
    slug: "websites",
    name: "Websites",
    eyebrow: "Digital presence",
    headline: "A website should make the next step obvious.",
    summary:
      "Professional websites and focused landing pages that help people understand your business, trust what you offer and take action.",
    fit: "For businesses and organisations that need a clearer online presence, a stronger first impression or a more useful route from discovery to enquiry.",
    image: "/services/hempon-website-homepage.webp",
    imageAlt: "Hempon Group website homepage showing its digital products and services",
    imageCaption: "Hempon Group website experience",
    outcomes: [
      "Explain your offer in language customers understand",
      "Build confidence before the first conversation",
      "Make enquiries, bookings or purchases easier to start",
    ],
    deliverables: [
      "Business and corporate websites",
      "Professional-services and practice websites",
      "Campaign, portfolio and personal-brand websites",
      "Landing pages and conversion-focused campaign pages",
      "Online stores and product catalogues",
      "Responsive layouts, contact paths and SEO foundations",
    ],
    approach: [
      "Understand the audience, offer and primary action",
      "Shape the page structure and content hierarchy",
      "Design and build for phone, tablet and desktop",
      "Test forms, navigation, accessibility and launch readiness",
    ],
    related: [
      "Kanyi J. & Company Advocates website",
      "Adoyo J. & Company Advocates digital presence",
      "Config-driven multi-industry website system",
    ],
    examples: [
      {
        title: "Kanyi J. & Company Advocates",
        context: "Professional identity and legal-service presentation",
        image: "/kanyi-advocates/cover_landscape.png",
        imageAlt: "Kanyi J. & Company Advocates website homepage",
      },
      {
        title: "Logistics website system",
        context: "Reusable website structure for an industry-specific service",
        image: "/projects/logistics/homepage.png",
        imageAlt: "Logistics website system homepage",
      },
    ],
  },
  {
    slug: "business-systems",
    name: "Business Systems",
    eyebrow: "Operational software",
    headline: "Bring everyday operations into clearer view.",
    summary:
      "Practical dashboards, portals and business applications shaped around the records, people and workflows your operation depends on.",
    fit: "For teams coordinating work across spreadsheets, messages or disconnected tools who need a more consistent operational workspace.",
    image: "/landlord-ledger/LL_landscape.png",
    imageAlt: "Landlord Ledger property operations product overview",
    imageCaption: "Connected operational records",
    outcomes: [
      "Make routine activity easier to record and review",
      "Improve visibility across important business information",
      "Reduce repeated entry and fragmented handovers",
    ],
    deliverables: [
      "Operational dashboards and admin portals",
      "Workflow-specific business applications",
      "Customer, property, stock and transaction records",
      "Reporting interfaces and data views",
      "Integrations with existing services where appropriate",
    ],
    approach: [
      "Map the current workflow and information needs",
      "Agree the smallest useful first release",
      "Build the core records and day-to-day journeys",
      "Validate permissions, reporting and real-world use",
    ],
    related: [
      "Farmora farm operations",
      "Landlord Ledger property operations",
      "FinAI business finance and inventory",
    ],
    examples: [
      {
        title: "Farmora",
        context: "Farm records, inventory, sales and operational reporting",
        image: "/farmora/dashboard.png",
        imageAlt: "Farmora farm operations dashboard",
      },
      {
        title: "FinAI",
        context: "Business finance and inventory visibility",
        image: "/finai/dashboard.png",
        imageAlt: "FinAI business finance dashboard",
      },
    ],
  },
  {
    slug: "mobile-apps",
    name: "Mobile Apps",
    eyebrow: "Mobile experiences",
    headline: "Useful workflows, wherever the work happens.",
    summary:
      "Focused mobile applications that put essential customer, field and business workflows within reach.",
    fit: "For organisations whose customers or teams need to complete important tasks away from a desk, sometimes with unreliable connectivity.",
    image: "/invoice-easy/cover_landscape.jpg",
    imageAlt: "InvoiceEasy mobile invoicing product overview",
    imageCaption: "Mobile-first product experience",
    outcomes: [
      "Put essential tasks in users’ hands",
      "Support field and customer-facing work",
      "Connect mobile activity with business information",
    ],
    deliverables: [
      "Android and iOS application experiences",
      "Customer and operational apps",
      "API and backend integrations",
      "Offline-aware workflows when the use case requires them",
      "Release and distribution preparation",
    ],
    approach: [
      "Define users, devices and field conditions",
      "Prioritise the core mobile journeys",
      "Build and test across representative screen sizes",
      "Prepare release, onboarding and support materials",
    ],
    related: [
      "Farmora Android app",
      "InvoiceEasy Android app",
      "Landlord Ledger Android app and PWA",
    ],
    examples: [
      {
        title: "Farmora",
        context: "Field and farm workflows accessible across devices",
        image: "/farmora/cover_landscape.jpg",
        imageAlt: "Farmora mobile and desktop product overview",
      },
      {
        title: "Landlord Ledger",
        context: "Property operations with an accompanying mobile experience",
        image: "/landlord-ledger/cover_landscape.jpg",
        imageAlt: "Landlord Ledger property management mobile product overview",
      },
    ],
  },
  {
    slug: "automation",
    name: "Automation",
    eyebrow: "Connected workflows",
    headline: "Spend less time repeating the same steps.",
    summary:
      "Workflow automation and integrations that move information between tools, reduce manual handling and make routine reporting easier.",
    fit: "For businesses where repeated admin, handovers, notifications or reporting are taking time away from higher-value work.",
    image: "/assets/portfolio/google-sheets-automation.png",
    imageAlt: "Google Sheets automation workflow and reporting interface",
    imageCaption: "Connected workflow automation",
    outcomes: [
      "Reduce avoidable manual steps",
      "Move information between existing tools more consistently",
      "Make routine updates and reporting easier to follow",
    ],
    deliverables: [
      "Form-to-sheet and document workflows",
      "Notifications and scheduled processes",
      "Data transformation and reporting automation",
      "System integrations and process handovers",
      "Workflow review and implementation",
    ],
    approach: [
      "Identify the repeated task and its exceptions",
      "Map inputs, outputs and ownership",
      "Automate the dependable steps first",
      "Test edge cases and document the handover",
    ],
    related: [
      "Google Forms to Google Sheets automation",
      "Reusable payment-engine integration work",
    ],
    examples: [
      {
        title: "Reusable payment engine",
        context: "A shared integration layer connecting multiple product workflows",
        image: "/payment-engine/cover_landscape.png",
        imageAlt: "Reusable payment engine integration architecture overview",
      },
      {
        title: "Logistics tracking workflow",
        context: "Structured shipment information and status visibility",
        image: "/projects/logistics/tracking.png",
        imageAlt: "Logistics shipment tracking interface",
      },
    ],
  },
  {
    slug: "ai-experiences",
    name: "AI Experiences",
    eyebrow: "Applied AI",
    headline: "Put AI where it helps someone get something done.",
    summary:
      "Context-aware AI features that help people find information, understand business data or move through a defined task—with clear boundaries and human handoff where needed.",
    fit: "For a specific customer or team task where AI can make information easier to find, interpret or act on—not simply to add an AI label.",
    image: "/finai/finai_landscape.png",
    imageAlt: "FinAI AI-powered finance product overview",
    imageCaption: "Applied AI in a business workflow",
    outcomes: [
      "Make relevant information easier to navigate",
      "Support faster first-line guidance",
      "Add useful intelligence to an existing workflow",
    ],
    deliverables: [
      "Website and product assistant experiences",
      "Knowledge-guided question and answer flows",
      "AI-supported analysis and summaries",
      "Features connected to approved business context",
      "Human handoff and fallback paths",
    ],
    approach: [
      "Choose a narrow, measurable user problem",
      "Identify trusted source information and boundaries",
      "Design the assistant journey and fallback",
      "Evaluate answer quality and refine before release",
    ],
    related: [
      "FinAI business insights",
      "Hempon contextual assistant direction",
    ],
    examples: [
      {
        title: "FinAI",
        context: "Business finance and inventory insights in context",
        image: "/finai/dashboard.png",
        imageAlt: "FinAI finance dashboard with business insights",
      },
      {
        title: "FinAI stock workspace",
        context: "Operational information presented for faster review",
        image: "/finai/stock.png",
        imageAlt: "FinAI inventory and stock management interface",
      },
    ],
  },
  {
    slug: "digital-products",
    name: "Digital Products",
    eyebrow: "Product development",
    headline: "Turn a useful idea into a product people can use.",
    summary:
      "From early product direction to production-ready web and mobile experiences, we help shape the product and build the systems behind it.",
    fit: "For founders and organisations developing a new digital service or improving an existing product experience.",
    image: "/devpilot/cover_landscape.png",
    imageAlt: "DevPilot digital product workspace overview",
    imageCaption: "Product design and engineering",
    outcomes: [
      "Clarify the problem and first useful release",
      "Connect user journeys with dependable product foundations",
      "Create room for the product to evolve",
    ],
    deliverables: [
      "Product discovery and scope definition",
      "Experience and interface design",
      "Web and mobile product development",
      "Authentication, data and integration foundations",
      "Iteration and ongoing product improvements",
    ],
    approach: [
      "Understand users, constraints and the product goal",
      "Prioritise journeys and define a practical release",
      "Design, engineer and test the product",
      "Launch, learn and improve from real use",
    ],
    related: ["InvoiceEasy", "FinAI", "DevPilot", "Farmora", "Landlord Ledger"],
    examples: [
      {
        title: "InvoiceEasy",
        context: "A focused invoicing product built around day-to-day billing",
        image: "/invoice-easy/cover_landscape.jpg",
        imageAlt: "InvoiceEasy cross-platform invoicing product overview",
      },
      {
        title: "Farmora",
        context: "A connected product for farm and inventory operations",
        image: "/farmora/cover_landscape.jpg",
        imageAlt: "Farmora farm management product overview",
      },
    ],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
