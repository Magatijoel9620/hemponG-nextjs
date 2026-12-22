/**
 * Phase 10 industry imagery.
 * Existing local assets are deliberately used so the update adds no external
 * image dependency or remote-host configuration.
 */
export type IndustryVisual = {
  src: string;
  alt: string;
  status: string;
  caption: string;
};

export const industryVisuals: Record<string, IndustryVisual> = {
  "professional-services": {
    src: "/assets/portfolio/kanyi-j-app.png",
    alt: "Kanyi J. & Company Advocates website visual showing its digital presence",
    status: "Documented client work",
    caption: "Professional-services website example",
  },
  agriculture: {
    src: "/assets/famora_landscape.jpg",
    alt: "Farmora overview showing farm-management records across web and mobile",
    status: "Documented product work",
    caption: "Farmora · Farm operations",
  },
  property: {
    src: "/assets/LL_landscape.jpg",
    alt: "Landlord Ledger overview showing rental property management on mobile",
    status: "Documented product work",
    caption: "Landlord Ledger · Property operations",
  },
  "business-finance": {
    src: "/assets/ie_landscape.jpg",
    alt: "InvoiceEasy product overview showing invoices and business-finance workflows",
    status: "Documented product work",
    caption: "InvoiceEasy · Business administration",
  },
  logistics: {
    src: "/assets/portfolio/logistics-homepage.png",
    alt: "SwiftRoute logistics website starter-kit preview with service and shipment interface",
    status: "Starter-kit preview",
    caption: "Logistics website starter-kit visual",
  },
  ecommerce: {
    src: "/assets/digital_exp.png",
    alt: "Hempon responsive website concept shown across desktop, tablet and mobile devices",
    status: "Illustrative design reference",
    caption: "Responsive digital-experience reference · Not a live store",
  },
};
