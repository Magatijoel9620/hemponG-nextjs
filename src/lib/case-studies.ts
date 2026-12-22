export type CaseStudyImage = {
  src: string;
  alt: string;
  caption: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  context: string;
  approach: string[];
  capabilities: string[];
  evidence: string[];
  projectUrl: string;
  liveUrl?: string;
  relatedService: string;
  /** Keep project galleries to a maximum of four verified local images. */
  gallery: CaseStudyImage[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "farmora",
    title: "Farmora",
    category: "Farm operations · Digital product",
    summary:
      "Bringing livestock, inventory, sales and everyday farm records into one operational workspace.",
    context:
      "Farm operations involve connected records: livestock, stock, customers, vendors, sales and expenses. Farmora brings these areas together so farm owners and managers can review day-to-day activity in one place.",
    approach: [
      "Organise livestock and farm activity records",
      "Connect inventory, products, customers and vendors",
      "Bring sales, expenses and financial records into the same workflow",
      "Provide dashboards, reports and export options",
    ],
    capabilities: [
      "Livestock and farm records",
      "Inventory and stock tracking",
      "Sales, customers and vendors",
      "Expenses and operational records",
      "Dashboards, reports and exports",
    ],
    evidence: [
      "A working Android application with web access",
      "A centralised workflow covering the listed farm operations",
      "Product details and project screenshots available in the Hempon portfolio",
    ],
    projectUrl: "https://portfolio.hempongroup.co.ke/projects/farmora",
    liveUrl: "https://farmora.hempongroup.co.ke/",
    relatedService: "Business Systems",
    gallery: [
      {
        src: "/assets/famora_landscape.jpg",
        alt: "Farmora product overview showing its farm management workspace",
        caption: "Farmora product overview",
      },
    ],
  },
  {
    slug: "landlord-ledger",
    title: "Landlord Ledger",
    category: "Property operations · Digital product",
    summary:
      "A connected workspace for rental properties, units, tenants, rent, arrears and maintenance.",
    context:
      "Rental administration spans property records, tenant relationships, recurring rent, payments and maintenance. Landlord Ledger centralises these records and adds tenant-facing property discovery through an integrated marketplace.",
    approach: [
      "Centralise properties, units and tenant records",
      "Support rent, payments and outstanding balances",
      "Provide receipts, tenant statements and reporting",
      "Include maintenance, inspections and property listings",
    ],
    capabilities: [
      "Property and unit management",
      "Tenant records and tenancy workflows",
      "Rent, payments and arrears",
      "Receipts and tenant statements",
      "Maintenance, inspections and reports",
    ],
    evidence: [
      "Android application and web access",
      "Integrated property marketplace",
      "Portfolio documentation and product access are available",
    ],
    projectUrl: "https://portfolio.hempongroup.co.ke/projects/landlord-ledger",
    liveUrl: "https://ledger.hempongroup.co.ke/",
    relatedService: "Business Systems",
    gallery: [
      {
        src: "/assets/LL_landscape.jpg",
        alt: "Landlord Ledger product overview for rental property operations",
        caption: "Landlord Ledger product overview",
      },
    ],
  },
  {
    slug: "invoiceeasy",
    title: "InvoiceEasy",
    category: "Business invoicing · Digital product",
    summary:
      "Making everyday invoicing, customer records and payment tracking easier to manage.",
    context:
      "Small businesses need a practical way to create invoices, keep customer and product information organised, and follow full or partial payments. InvoiceEasy brings those billing tasks into a focused mobile workflow.",
    approach: [
      "Create and manage professional invoices",
      "Maintain customer and product records",
      "Track full and partial payments",
      "Generate PDF documents for printing and sharing",
      "Review invoice history and reports",
    ],
    capabilities: [
      "Professional invoices",
      "Customer and product records",
      "Full and partial payment tracking",
      "PDF, print and sharing workflows",
      "Invoice history and reports",
    ],
    evidence: [
      "Android application",
      "Documented invoice, payment and PDF workflows",
      "Product information and access are available through Hempon Downloads",
    ],
    projectUrl: "https://portfolio.hempongroup.co.ke/projects/flutter-invoice-app",
    liveUrl: "https://downloads.hempongroup.co.ke/invoice-easy/",
    relatedService: "Business Systems",
    gallery: [
      {
        src: "/assets/ie_landscape.jpg",
        alt: "InvoiceEasy product overview for mobile business invoicing",
        caption: "InvoiceEasy product overview",
      },
    ],
  },
  {
    slug: "finai",
    title: "FinAI",
    category: "Business finance · Digital product",
    summary:
      "Bringing everyday business finance and inventory information into one view, with AI-powered insights.",
    context:
      "Small businesses often need to review income, expenses, sales, stock and customer balances together. FinAI brings these records into one workspace and provides business performance views and AI-powered insights.",
    approach: [
      "Record income and expenses",
      "Manage products and inventory",
      "Track sales, invoices and receipts",
      "Review customer balances and supplier payables",
      "Use reports and AI-powered insights to review performance",
    ],
    capabilities: [
      "Income and expense tracking",
      "Inventory and product management",
      "Sales, invoices and receipts",
      "Customer balances and supplier payables",
      "Profit, cash flow and AI-powered insights",
    ],
    evidence: [
      "Live web application with PWA support",
      "Product scope documented in the current app registry and downloads catalogue",
      "No financial performance claims or quantified outcomes are asserted",
    ],
    projectUrl: "https://portfolio.hempongroup.co.ke/projects/fintrack-ai",
    liveUrl: "https://finai.hempongroup.co.ke/",
    relatedService: "Business Systems",
    gallery: [
      {
        src: "/assets/finai_landscape.png",
        alt: "FinAI product overview for business finance and inventory management",
        caption: "FinAI product overview",
      },
    ],
  },
  {
    slug: "devpilot",
    title: "DevPilot",
    category: "Personal productivity · Digital product",
    summary:
      "A personal productivity workspace for organising projects, planning daily priorities and tracking progress across ongoing work.",
    context:
      "DevPilot explores how project planning, task management and daily priorities can come together in a focused personal workspace for developers and entrepreneurs managing multiple streams of work.",
    approach: [
      "Bring projects and applications into a central workspace",
      "Support daily planning and priority management",
      "Track tasks and project progress",
      "Provide workload visibility and a responsive web experience",
    ],
    capabilities: [
      "Centralised project and app management",
      "Daily planning and priority management",
      "Task and progress tracking",
      "Workload visibility",
      "Cloud-backed workspace",
    ],
    evidence: [
      "Live web application with PWA support",
      "Portfolio project description documents authentication and persistent data",
      "No productivity or time-saving metrics are claimed",
    ],
    projectUrl:
      "https://portfolio.hempongroup.co.ke/projects/building-devpilot-personal-productivity-app",
    liveUrl: "https://devpilot.hempongroup.co.ke/",
    relatedService: "Digital Products",
    gallery: [
      {
        src: "/assets/devpilot_landscape.png",
        alt: "DevPilot product overview for personal project and task management",
        caption: "DevPilot product overview",
      },
    ],
  },
  {
    slug: "kanyi-advocates",
    title: "Kanyi J. & Company Advocates",
    category: "Professional services · Website redesign",
    summary:
      "A more modern digital first impression for a legal practice, with clearer service presentation and responsive navigation.",
    context:
      "The project focused on helping a law firm present its professional identity and services through a contemporary online experience, with an emphasis on information hierarchy, intuitive navigation and accessibility across desktop and mobile.",
    approach: [
      "Present the firm and its professional identity clearly",
      "Improve the hierarchy of service and practice information",
      "Use responsive layouts and intuitive navigation",
      "Create a polished visual experience across devices",
    ],
    capabilities: [
      "Professional-services website design",
      "Responsive page layouts",
      "Content hierarchy and navigation",
      "Modern visual presentation",
    ],
    evidence: [
      "Portfolio project description and screenshots",
      "Live firm website link",
      "No enquiry or revenue uplift figures are claimed",
    ],
    projectUrl:
      "https://portfolio.hempongroup.co.ke/projects/kanyi-j-advocates-website",
    liveUrl: "https://www.kanyij-advocates.co.ke/",
    relatedService: "Websites",
    gallery: [
      {
        src: "/assets/portfolio/kanyi-j-app.png",
        alt: "Kanyi J. and Company Advocates website project preview",
        caption: "Kanyi J. & Company Advocates website preview",
      },
    ],
  },
  {
    slug: "google-sheets-automation",
    title: "Google Sheets Data Automation",
    category: "Workflow automation · Integration",
    summary:
      "Turning raw Google Form responses into structured summaries and dynamic charts through Apps Script.",
    context:
      "The documented workflow automates the transformation of Google Form responses into structured summaries. It categorises questions, generates table and card summaries, creates dynamic charts and supports on-demand report generation from a custom Sheets menu.",
    approach: [
      "Receive Google Form submissions",
      "Process and categorise response data",
      "Generate summary views in table and card formats",
      "Create dynamic charts for review",
      "Allow on-demand report generation from a Sheets menu",
    ],
    capabilities: [
      "Google Apps Script automation",
      "Form-to-Sheets processing",
      "Structured summaries",
      "Dynamic charts",
      "On-demand report generation",
    ],
    evidence: [
      "Portfolio project description and screenshots",
      "Automation is documented as triggered on form submission",
      "No quantified time-saving claims are asserted",
    ],
    projectUrl:
      "https://portfolio.hempongroup.co.ke/projects/google-apps-script-automation",
    relatedService: "Automation",
    gallery: [
      {
        src: "/assets/portfolio/google-sheets-automation.png",
        alt: "Google Sheets automation workflow illustration showing spreadsheet data moving into generated outputs",
        caption: "Automated spreadsheet reporting workflow",
      },
    ],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((item) => item.slug === slug);
}
