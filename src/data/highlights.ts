/**
 * The headline results shown right under the hero. Every figure here is also
 * in the case study it links to (`slug`), which is where the accent colour and
 * the growth chart come from.
 */

export const leadHighlight = {
  slug: "cps-procurement",
  kicker: "Procurement",
  value: "₹11.5 Cr",
  label: "procurement value processed",
  body: "Requisition to payment in one pipeline, with blind quotes, AI rate benchmarks and two-gate approvals.",
  stats: [
    { value: "837", label: "suppliers managed" },
    { value: "486", label: "purchase requisitions" },
    { value: "254", label: "purchase orders issued" },
  ],
};

export const growthHighlight = {
  slug: "website-seo-geo",
  kicker: "Website · SEO, AEO & GEO",
  value: "4.8×",
  label: "organic search clicks in three months",
  body: "A 41-page brochure rebuilt into a 509-page content engine for Google and AI search.",
  facts: ["Avg. Google position 19.2 → 14.1", "496 pages indexed"],
};

export const highlightCards = [
  {
    slug: "finance-imprest",
    kicker: "Finance",
    value: "₹1.96 Cr",
    label: "payments disbursed",
    body: "Field cash approved over WhatsApp, with AI checking every receipt.",
    facts: ["1,241 cash advances", "2,197 expenses verified"],
  },
  {
    slug: "hagerstone-hub",
    kicker: "Platform",
    value: "75",
    label: "employees on it every day",
    body: "Eight business apps behind one login, on one database.",
    facts: ["8 apps", "44 project sites", "14 roles"],
  },
  {
    slug: "marketing-engine",
    kicker: "Sales CRM",
    value: "614",
    label: "leads and deals in one pipeline",
    body: "Six lead sources, each scored and traceable, with outreach from inside the CRM.",
    facts: ["97,707 contacts", "6 lead sources"],
  },
  {
    slug: "plumbline-whatsapp-gateway",
    kicker: "Infrastructure",
    value: "₹0",
    label: "per-message WhatsApp fees",
    body: "A self-hosted gateway replaced the paid vendor behind every approval and reminder.",
    facts: ["Self-hosted", "Drop-in for the old API"],
  },
];
