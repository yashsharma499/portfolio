/** One before/after pair, drawn as two bars. */
export type GrowthMetric = {
  label: string;
  /** the period one figure covers, shown small beside the label */
  window?: string;
  before: number;
  after: number;
  /** print as 13.6K / 179K instead of the full figure */
  compact?: boolean;
  multiple: string;
};

export type Growth = {
  title: string;
  beforeLabel: string;
  afterLabel: string;
  metrics: GrowthMetric[];
  source: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  short: string;
  tag: string;
  /** the business problem this system solves, in one line */
  solution: string;
  summary: string;
  stats: { value: string; label: string }[];
  /** the one figure shown beside the title in the work list; defaults to stats[0] */
  headline?: { value: string; label: string };
  /** measured before/after results, drawn as a chart */
  growth?: Growth;
  problem: string;
  built: string[];
  architecture: string[];
  ai: string[];
  /** `**double asterisks**` mark the part of each line to emphasise */
  impact: string[];
  stack: string[];
  accent: string;
  flagship?: boolean;
};

export const companyIntro = {
  company: "Hagerstone International Pvt. Ltd.",
  role: "Full-Stack & AI Engineer",
  context:
    "An interior design & turnkey build firm running 44 project sites across India. I designed and shipped its entire in-house ERP ecosystem — eight production systems unified under one portal, one Postgres, and a WhatsApp-first automation spine running on a self-hosted gateway I built — plus AI tooling for quantity takeoff and marketing.",
  themes: [
    "WhatsApp as the company's operating system — approvals, dispatch and reminders over chat, in English and Hindi",
    "AI proposes, a named human disposes — an LLM never releases money",
    "API keys never touch the browser — every AI call runs through a server-side proxy",
    "Cost engineering built-in — model routing by task, cost-gated LLM calls, free-tier caches",
  ],
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "hagerstone-hub",
    title: "Hagerstone Hub",
    short: "Unified company portal — one login for the entire business",
    tag: "Flagship · Platform",
    solution: "Replaces 3 logins and scattered spreadsheets with one portal the whole company works from",
    flagship: true,
    summary:
      "The single sign-on operations portal for the whole company: eight business apps behind one login, plus a delegation & gamification engine, a WhatsApp command center, founder analytics, and an agentic SQL chatbot.",
    stats: [
      { value: "75", label: "employees using it daily" },
      { value: "8", label: "business apps unified" },
      { value: "44", label: "project sites managed" },
      { value: "3→1", label: "databases consolidated" },
    ],
    problem:
      "The company ran on three separate database projects with three logins, plus spreadsheets and WhatsApp threads. No shared identity, no cross-module analytics, no single audit trail.",
    built: [
      "Single sign-on launchpad: every employee gets a role-aware portal into Attendance, Finance, Procurement, HR, Labour, Marketing and more — 14 roles with per-employee overrides and hardened route guards.",
      "One-click employee onboarding that detects and links existing identities across modules instead of duplicating them, auto-assigns employee codes, and delivers WhatsApp invites.",
      "Delegation & gamification engine: tasks flow assigned → submitted → AI-scored → head-verified → pointed → leaderboarded, with a Hinglish Kanban, effort-tier points, late-penalty rules and 3D podium visualisations.",
      "GIE Command Center: leadership WhatsApp group chatter becomes tracked, dispatched, auto-chased tasks — zero re-typing. Escalating nudges with automatic point deductions for non-response.",
      "Founder analytics cockpit: nine headline KPIs unifying finance, procurement and delegation — spend trends, imprest funnels, vendor ageing, per-project cost rollups — all drillable with CSV export.",
      "\"Ask the Data\" chatbot: an agentic loop over guarded read-only SQL with schema grounding, name resolution across identity tables, and chart presentation.",
    ],
    architecture: [
      "Three separate database projects collapsed into one Postgres with schema-per-module and one auth — executed with written cutover runbooks.",
      "Sensitive analytics served only through guarded SECURITY DEFINER RPCs returning aggregates — never raw table reads.",
      "Cost-gated summarisation: the LLM call only fires when a tagged leadership sender posts, not on every message.",
      "Realtime push for gamification and analytics; polling tuned to 90–120s where realtime isn't needed.",
    ],
    ai: [
      "Claude routed by task: a fast model for scoring and OCR, a reasoning model for chat and synthesis.",
      "Anti-hallucination tooling: the SQL agent inspects real column values before filtering and is capped to read-only SELECTs.",
      "AI task scoring always lands on a human head for final say — points are suggestions, not verdicts.",
    ],
    impact: [
      "**One login and one audit trail** for the whole company.",
      "Leadership decisions leave WhatsApp as **tracked tasks with owners and deadlines**, automatically chased.",
      "Founders see finance + procurement + execution in **one live cockpit** instead of five spreadsheets.",
    ],
    stack: ["React 19", "TypeScript", "Vite", "Tailwind", "Supabase", "Postgres", "Edge Functions", "Claude", "n8n", "React Three Fiber", "WhatsApp API"],
    accent: "#7C3AED",
  },
  {
    slug: "cps-procurement",
    title: "CPS — Centralised Procurement",
    short: "Anti-corruption procurement, engineered structurally",
    tag: "Procurement · AI",
    solution: "Stops price gouging and vendor favouritism — every rupee bought at a benchmarked, auditable rate",
    summary:
      "The full procurement lifecycle — requisition to payment — rebuilt to structurally guarantee zero corruption, best market rates and full auditability. Running in production at real scale.",
    stats: [
      { value: "₹11.5 Cr", label: "procurement value processed" },
      { value: "837", label: "suppliers managed" },
      { value: "486", label: "purchase requisitions" },
      { value: "254", label: "purchase orders issued" },
    ],
    problem:
      "Procurement for an interior design and fit-out company is where money leaks: cozy vendor relationships, invisible price gouging, untracked advances. Policy alone doesn't fix it — structure does.",
    built: [
      "End-to-end flow: PR → auto-RFQ → quotes → comparison → PO → delivery → GRN → payment reconciliation, plus work orders, BOQs, site stock and advances.",
      "Blind quoting: quotes are shown by reference only until comparison; a 3-quote minimum and no-self-approval are enforced by the system.",
      "Forced supplier freshness: auto-RFQ targets 5+ suppliers and requires at least two who haven't been awarded in 90 days.",
      "Two-gate payments: a tranche plan approved at PO stage, then a separate founder approval per release — with authorized-vs-executed reconciliation and auto-escalation on stale advances.",
      "Approved comparisons freeze into immutable snapshots — the founder sees exactly what was decided, forever.",
      "Kanban pipeline with a \"currently with\" owner on every item, plus analytics, audit log, and IT-head-only overrides that require a written reason.",
    ],
    architecture: [
      "Runtime rule engine: a ~40-row config table toggles rules (e.g. historical-capture mode) without a deploy.",
      "Simplified Hinglish UI for site roles — designed for low-literacy field usability.",
      "Founder PO approvals happen over a WhatsApp link; the browser never holds an AI key.",
    ],
    ai: [
      "Live market-rate benchmarking: Claude + web search across Indian B2B marketplaces, compared against historical PO rates; quotes >25% over benchmark demand written justification.",
      "Vision-based document intelligence: quote parsing with confidence-scored line extraction, invoice & GRN extraction with variance blocking, supplier visiting-card auto-fill.",
      "BOQ-to-BOM suggestions from Excel/PDF project documents.",
    ],
    impact: [
      "**Every rupee of procurement is traceable** from request to reconciled payment.",
      "Fresh suppliers get a structural seat at the table — **rates stay honest** without anyone policing.",
      "**4,200+ audit entries** and counting; disputes end at the immutable snapshot.",
    ],
    stack: ["React 19", "TypeScript", "Supabase", "Postgres", "Edge Functions", "Claude Vision", "jsPDF", "n8n", "WhatsApp API"],
    accent: "#6366F1",
  },
  {
    slug: "finance-imprest",
    title: "Finance — Imprest & Expense",
    short: "AI-verified field cash, WhatsApp-approved",
    tag: "Finance · Mobile",
    solution: "Field cash released in minutes over WhatsApp, with AI checking every receipt for fraud",
    summary:
      "Imprest-first expense management across 44 project sites: no receipt exists without an approved, funded advance behind it. AI verifies receipts; approvers reply on WhatsApp.",
    stats: [
      { value: "₹1.96 Cr", label: "payments disbursed" },
      { value: "1,241", label: "cash advances processed" },
      { value: "2,197", label: "expenses verified" },
      { value: "44", label: "sites covered" },
    ],
    problem:
      "Field teams need cash fast; finance needs control. Paper receipts, untracked advances and chat-thread approvals meant money moved faster than accountability.",
    built: [
      "Category-aware request wizard: food computed from per-site rate tables, travel estimated from live distance data, cab fares OCR'd from screenshots.",
      "Risk-scaled routing engine: approval depth scales with amount and site — small requests take a short path, big ones go through directors.",
      "Reply-in-WhatsApp approvals: an inbound webhook parses multilingual replies (YES / HAAN / JI / ✅) to advance or reject without opening the app.",
      "Auto-block enforcement: miss the receipt deadline after payment and new advances are barred until finance clears you.",
      "Settlements for partial approvals, a PO-payments bridge synced with procurement, and a leadership Kanban showing money-in-motion with ageing and bottleneck flags.",
      "Bilingual (English/Hindi) React Native mobile app for the field, WebSocket-live web dashboard for finance.",
    ],
    architecture: [
      "Three deployables — Node/Express API with native WebSocket push, Expo mobile app, React dashboard — on one Postgres with RLS.",
      "36 ordered migrations; realtime subscriptions on the tables that matter.",
      "Weighted verification scoring blended with OCR confidence → auto-verified / manual review / blocked tiers.",
    ],
    ai: [
      "Claude OCR extracts amount, transaction ID, date and status from payment screenshots.",
      "Weighted fraud scoring: amount match, date proximity, payment status and txn-ID validity — plus duplicate detection across a 7-day window.",
      "AI travel estimation combining live distance data with model reasoning.",
    ],
    impact: [
      "Every rupee of field cash traces to an **authorised, funded request**.",
      "Receipt verification went from manual review of everything to **manual review of exceptions**.",
      "Approvers act **in seconds from WhatsApp** — in whichever language they reply.",
    ],
    stack: ["Node.js", "Express", "WebSockets", "Expo / React Native", "React", "Supabase", "Postgres", "Claude", "Google Maps APIs", "n8n"],
    accent: "#0891b2",
  },
  {
    slug: "lcs-labour",
    title: "LCS — Labour & Contractor",
    short: "Every wage payment governed, AI-checked, human-confirmed",
    tag: "Payments · Governance",
    solution: "No contractor gets paid without verified proof — ghost labour and inflated bills stop at the gate",
    summary:
      "Contractor and daily-wage payments from onboarding to retention release — built for field teams that barely touch software. AI checks everything; a named human confirms; AI never releases money.",
    stats: [
      { value: "2", label: "payment tracks, one pipeline" },
      { value: "1", label: "edge function (by design)" },
      { value: "100%", label: "RLS-enforced tables" },
      { value: "0", label: "backend servers" },
    ],
    headline: { value: "100%", label: "RLS-enforced tables" },
    problem:
      "Labour payments are high-volume, low-literacy and fraud-prone. The field team needed something as simple as a camera; finance needed gates as strict as a bank.",
    built: [
      "Two payment tracks merging into one pipeline: measured work billed at locked BOQ rates capped at work-order value, and attendance-based daily wages from a confirmed digital muster.",
      "Mobile-first capture: the site team photographs evidence; AI reads, files and flags; a human confirms with one tap.",
      "Full lifecycle: onboarding → daily capture → AI verification → payment → retention release → defect-liability period → closure.",
    ],
    architecture: [
      "Deliberately serverless: business logic lives in Postgres functions — gate checks, deduction math, cumulative ceilings, retention triggers — with RLS on every table and an append-only audit log.",
      "Exactly one Edge Function holds the AI key server-side and routes checks by gate.",
      "Additive integration: lives in an isolated schema, shares platform auth, reads the supplier master read-only — an explicit never-alter-existing-systems rule.",
    ],
    ai: [
      "Gate-routed AI checks return extracted fields, confidence, reasons and flags — humans see why, not just what.",
      "Designed from a PRD that was rewritten after verifying every assumption against the live database.",
    ],
    impact: [
      "Every payment to every worker passes **the same gates** — no exceptions, no side-channels.",
      "Field capture takes **seconds**; governance happens in the database, invisibly.",
    ],
    stack: ["React 18", "TypeScript", "Vite", "Tailwind", "Supabase", "Postgres Functions", "RLS", "Claude"],
    accent: "#9333ea",
  },
  {
    slug: "hireflow-hr",
    title: "HireFlow — HR & Attendance",
    short: "AI hiring pipeline + zero-cost geofenced attendance",
    tag: "HR · Automation",
    solution: "Cuts hiring effort with AI screening, and proves site attendance without hardware or subscriptions",
    summary:
      "The company's hiring pipeline — sourcing to offer letter — with AI at every stage, plus a geofenced attendance system built entirely on free infrastructure.",
    stats: [
      { value: "75", label: "employees on attendance" },
      { value: "9", label: "AI-powered hiring stages" },
      { value: "₹0", label: "maps/geo API cost" },
      { value: "100%", label: "candidate PII secured" },
    ],
    headline: { value: "9", label: "AI-powered hiring stages" },
    problem:
      "Hiring ran on inboxes and gut feel; attendance ran on a Google Sheet. Both needed structure without adding recurring API costs.",
    built: [
      "AI hiring pipeline: resume screening, JD enhancement, call-prep briefs, interview questionnaires, feedback synthesis, reference summaries and offer-letter generation.",
      "Candidate pipeline with duplicate detection, document verification workflow, and a call queue with retry and callback reminders.",
      "Attendance portal: PIN-free punch identified from the session token, live team map and timeline from punch locations, leave records and rosters.",
      "n8n automations alongside: job posting, resume collection from Gmail and WhatsApp, acknowledgements, document and probation reminders.",
    ],
    architecture: [
      "Deliberately free geo stack: browser geolocation, OpenStreetMap tiles, open reverse-geocoding, haversine geofence math — no paid maps API.",
      "An RLS hardening pass closed a real hole where anonymous users could read and write candidate PII across 11 tables.",
      "Attendance moved off Google Sheets into a governed database, so payroll and site presence finally reconcile.",
    ],
    ai: [
      "Resume parsing across PDF and Word, screening against role requirements with structured verdicts.",
      "Offer letters generated as native documents from templates.",
    ],
    impact: [
      "A **110-assertion end-to-end test pass** against live infrastructure found and fixed **12 bugs** — including a timezone bug silently scheduling every interview 5.5 hours off.",
      "Hiring decisions carry AI-prepared context; attendance is verifiable **without hardware or subscriptions**.",
    ],
    stack: ["React 18", "Vite", "Supabase", "Edge Functions", "OpenAI", "Leaflet / OSM", "n8n", "WhatsApp API"],
    accent: "#8b5cf6",
  },
  {
    slug: "facade-management",
    title: "Facade Management System",
    short: "Complete facade business system — rates to tenders to site execution",
    tag: "End-to-End System",
    solution: "Turns days of Excel estimating into minutes, with quotes and site execution on the same record",
    summary:
      "The complete facade business on one system: rate calculation across six glazing systems, versioned estimates, client quotation PDFs, tender management, budget sheets, material masters and SLA-tracked site execution — with the costing engine verified to match the legacy Excel to within ₹1.",
    stats: [
      { value: "6", label: "facade systems" },
      { value: "75", label: "material catalogue" },
      { value: "9", label: "auto-created work stages" },
      { value: "₹1", label: "parity vs legacy Excel" },
    ],
    headline: { value: "₹1", label: "parity vs legacy Excel" },
    problem:
      "Facade costing lived in a fragile Excel sheet only two people understood. Every estimate was slow, unversioned and impossible to audit.",
    built: [
      "Live per-m² rate calculator across six built-in systems — straight and curved glazing, louvres, ACP, frameless doors, railing — with versioned rate cards.",
      "Multi-system estimates with full version history and risk-based markup tiers plus a separate contingency line.",
      "Client quotation PDF generation with an approve/reject audit trail.",
      "Approval auto-creates nine work stages with SLA-based colour escalation, and material needs raise a purchase requisition directly into the procurement system with one click.",
      "Beyond estimation: tender tracking with per-tender detail pages, project budget sheets, assembly definitions, material/rate masters and a verification console — the whole facade vertical, not just costing.",
      "Tender pre-qualification (PQ) form-filling automation shipped as a companion Python service.",
    ],
    architecture: [
      "Lives in its own schema on the shared platform database; AI calls go through a server-side proxy.",
      "The calculation engine was validated line-by-line against the company's legacy Excel until outputs matched to within one rupee — trust before rollout.",
    ],
    ai: [
      "AI-assist for parsing tender documents and rate references into structured estimate inputs.",
    ],
    impact: [
      "Estimates that took **days now take minutes**, with every version and approval on record.",
      "Site execution and procurement flow from the same approved estimate — **no re-typing, no drift**.",
    ],
    stack: ["React 19", "TypeScript", "Vite", "Tailwind", "Supabase", "Postgres", "Edge Functions", "Claude"],
    accent: "#0284c7",
  },
  {
    slug: "marketing-engine",
    title: "Marketing & Sales ERP",
    short: "The sales CRM — every lead, deal and contact in one scored, traceable pipeline",
    tag: "Sales · CRM · AI",
    solution: "Pulls deals out of private spreadsheets, inboxes and phones into one pipeline the whole sales team works from",
    summary:
      "The company's sales and marketing operation as software: a Kanban pipeline over leads from six sources, WhatsApp and email outreach from inside the CRM, drip campaigns, a visual WhatsApp chatbot builder and an AI morning briefing — plus the founder's standalone sales engine, a 97,707-contact universe and a ₹20 Cr/month target, moved off spreadsheets and into the ERP.",
    stats: [
      { value: "614", label: "leads & deals in the pipeline" },
      { value: "97,707", label: "contacts in the sales universe" },
      { value: "6", label: "lead sources, each traceable" },
      { value: "₹20 Cr", label: "monthly target tracked live" },
    ],
    problem:
      "Sales ran on the founder's private spreadsheets, a workbook of architect meetings, a shared mailbox and personal phones. Nobody could see the whole pipeline, website enquiries sat in a general bucket with no record of how fast anyone replied, and when a salesperson left, their deals went quiet with them.",
    built: [
      "Drag-and-drop Kanban pipeline with stages that enforce their own rules — a deal can't be marked Won without a value and a note, and a Lost deal becomes eligible for re-engagement after 90 days.",
      "100-point lead scoring across budget, source, profile completeness, 30-day activity and stage, rolled into Hot / Warm / Lukewarm / Cold and re-scored after every call and meeting.",
      "Outreach from inside the CRM: WhatsApp and email per lead, drip sequences with media, a rich-text email template editor with open/click tracking, and a STOP reply opting a lead out of every campaign automatically.",
      "Visual WhatsApp chatbot builder on a node canvas with a simulator; inbound replies are matched to their lead by phone, logged on the timeline, alerted to the team and handed to the chatbot.",
      "The founder's sales engine brought in from spreadsheets: a Contact Universe kept apart from real leads (\"Add to pipeline\" graduates one contact at a time), a ₹20 Cr/month target dashboard with a weighted pipeline and critical list, and the founder's deals handed to a new owner with every next action turned into a dated task.",
      "A desk per source — Website Leads with reply time per enquiry and the form that captured it, an Architect Drive showing where each firm's conversation stopped, a sales-mailbox pipeline — plus a meetings log, a profiles & pitches library and a phone-first quick-action bar.",
      "A public, sector-segmented project showcase personalised per prospect: a rep shares the link, and the prospect opening it is logged on the lead's timeline.",
      "Beyond the ERP: the company website rebuilt as an SEO, AEO and GEO content engine, from 41 to 509 pages — covered in its own case study.",
    ],
    architecture: [
      "Lives in its own schema on the shared platform Postgres. RLS makes data readable only by an active ERP profile — not any platform login, not the anon key — and new sign-ups wait until an admin activates them.",
      "Provenance is a column, not a guess: every lead and timeline entry carries its data set (ERP, Website, Founder Pipeline, Founder Universe, Architect Drive, Sales BD), shown as a coloured tag and a tab everywhere.",
      "Idempotent, dry-run-able import scripts with written merge rules — company-only matches merge only when one side names no person, and an import never moves a deal backwards — plus a read-only \"as received\" snapshot of each source row beside the live deal.",
      "WhatsApp runs on the company's self-hosted gateway behind a route compatible with the old vendor's API, so leaving the paid vendor was a URL and secret swap; every sender returns a result instead of throwing.",
      "Webhooks and Vercel crons verify their own secrets; the crons drive campaign drips, overdue and stale-lead flags, and the morning briefing.",
    ],
    ai: [
      "Claude Haiku behind a server-side helper that tolerates fenced or prose-wrapped JSON — drafts WhatsApp and email messages from a lead's recent history, recaps a lead's full timeline, and summarises pipeline health.",
      "A WhatsApp morning briefing, Monday to Saturday: overdue follow-ups, hot leads going cold and deals in negotiation, written by Claude from live pipeline data.",
      "Website enquiries are AI-categorised the moment they land, fire-and-forget, so a failed model call can never cost a lead.",
      "Where a person should decide, nothing auto-sends: company profiles and pitches open pre-filled in WhatsApp or email, and a human taps send.",
    ],
    impact: [
      "**Six lead sources feed one pipeline**, and every deal still shows where it came from.",
      "When a salesperson leaves, **their book stays**: each deal keeps its timeline, tasks and original source record.",
      "Leadership reads the target, weighted pipeline and critical list from **one dashboard** instead of a private spreadsheet.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind", "shadcn/ui", "Supabase", "Postgres RLS", "TanStack Query", "Zustand", "React Flow", "Tiptap", "Recharts", "Resend", "Claude", "WhatsApp Gateway", "Vercel Cron"],
    accent: "#d946ef",
  },
  {
    slug: "website-seo-geo",
    title: "Website — SEO, AEO & GEO",
    short: "The company website rebuilt as a content engine for Google and AI search",
    tag: "Growth · Search · AI Search",
    solution: "Gets the company found — 4.8× the organic clicks and 13× the search impressions in three months",
    summary:
      "The company website rebuilt from a 41-page brochure into a 509-page content engine, made to rank in Google, be quoted in answer boxes and be cited by AI assistants. In three months organic clicks rose 4.8×, search impressions 13× and the average Google position moved from 19 to 14.",
    stats: [
      { value: "4.8×", label: "organic clicks in 28 days" },
      { value: "13×", label: "search impressions" },
      { value: "41 → 509", label: "pages live" },
      { value: "496", label: "pages indexed by Google" },
    ],
    headline: { value: "4.8×", label: "organic search clicks in 3 months" },
    growth: {
      title: "Three months, measured",
      beforeLabel: "Sep",
      afterLabel: "Dec",
      metrics: [
        { label: "Organic search clicks", window: "per 28 days", before: 309, after: 1490, multiple: "4.8×" },
        { label: "Search impressions", window: "per 28 days", before: 13600, after: 179000, compact: true, multiple: "13×" },
        { label: "Pages live", before: 41, after: 509, multiple: "12×" },
        { label: "Active users", window: "per month", before: 1100, after: 3900, compact: true, multiple: "3.5×" },
      ],
      source:
        "Google Search Console and GA4. Search figures compare the 28 days to late September with the 28 days to 10 December 2026.",
    },
    problem:
      "The website was a 41-page brochure. Prerendering had broken on the host, so Google was served pages with their content missing; the contact form was silently discarding every enquiry; and the site drew about 300 search clicks a month at an average position of 19.",
    built: [
      "MDX content engine where a new page is one file, not five: fourteen collections — materials, glossary, guides, comparisons, calculators, industries, industrial estates and service sub-pages — with Zod-validated frontmatter, automatic routing and a sitemap built from real per-page dates.",
      "33 planning and engineering calculators that work from the visitor's own inputs: the formula is shown, the assumptions are editable and the standard behind each default is cited.",
      "Answer-first writing for AEO: every content page opens with a definition a search engine can lift, and the build rejects a page without one. Service and project pages carry FAQs and spec tables.",
      "GEO for AI assistants: llms.txt generated from the content index on every build, a markdown copy of every content page, IndexNow pings on deploy, one Organization entity with a stable ID across the site, and every cited standard linked to its publisher.",
      "Structured data across the site — breadcrumbs, FAQs, articles, image galleries, local business, job postings and video — with image and video sitemaps behind one sitemap index.",
      "Technical SEO passes driven by Search Console and an Ahrefs audit: per-route prerendering restored, legacy 404s redirected, titles and descriptions cut to length, and every page linked from several others so crawlers reach it.",
      "Page weight: main JavaScript bundle cut 26%, the homepage hero video from 16.8 MB to 4.8 MB, each deploy from 358 MB to 162 MB, and code loaded per page.",
      "Lead capture fixed and measured: the contact form and cost estimator stopped losing enquiries, every page got WhatsApp, call and callback actions, and every lead records where it came from, with calls, form starts and calculator use counted as events.",
      "A careers section that posts applications straight into the HR hiring pipeline, plus a written publishing guide and handover brief so a content intern could add pages in the same format.",
    ],
    architecture: [
      "Kept the existing Vite + React app and gave it a prerender step that writes static HTML for every route, so search engines and AI crawlers get the full content without a framework rewrite.",
      "The build is the reviewer: it fails if a sitemap URL would reach Google as a 404, if an image breaks its weight budget, or if a content page is missing its definition.",
      "Risky collections are locked in code — cost and compliance pages cannot publish without a named reviewer, and a client-safety check blocks client names and rupee figures in design studies.",
      "One content index feeds routing, the sitemaps, llms.txt and the markdown copies, so a page cannot exist in one and be missing from another.",
    ],
    ai: [
      "Pages drafted with Claude against a written SEO, AEO and GEO style guide, sourced from published standards (IS, NBC, ECBC) that are named and linked on the page.",
      "A GEO audit of how AI assistants see the site, turned into fix directives and shipped.",
      "Visits from AI assistants are tracked as their own channel in analytics: 158 sessions in the last 30 days, up 58%.",
    ],
    impact: [
      "Organic clicks went from 309 to **1,490 per 28 days (4.8×)**, search impressions from 13.6K to **179K (13×)** and average position from 19.2 to **14.1** — Search Console, 28 days to late September against 28 days to 10 December 2026.",
      "Google has **496 pages indexed**, up from a 41-page site.",
      "Monthly active users grew from about 1.1K to **3.9K (3.5×)**, and organic search sessions more than doubled to **2.1K a month**.",
      "Pages the engine created now rank on their own: a pump head calculator and a curtain-wall glossary entry are among the **five most-clicked pages** on the site.",
    ],
    stack: ["Vite", "React", "TypeScript", "MDX", "Zod", "Tailwind", "shadcn/ui", "Vercel", "JSON-LD", "IndexNow", "Search Console", "GA4", "Ahrefs", "Claude"],
    accent: "#e11d48",
  },
  {
    slug: "lead-scraper",
    title: "Lead Scraper",
    short: "Vendor discovery with a pay-once cache",
    tag: "Tooling · Cost Engineering",
    solution: "Finds and scores vendors in any city instantly — and never pays for the same search twice",
    summary:
      "Search contractors and vendors across India, score them for commercial fitness, and never pay for the same search twice — a read-through cache keeps the whole thing inside free-tier limits.",
    stats: [
      { value: "6", label: "scoring signals" },
      { value: "1×", label: "API cost per unique search" },
      { value: "0", label: "workflow changes for adoption" },
    ],
    headline: { value: "1×", label: "API cost per unique search" },
    problem:
      "Finding vendors in new cities meant paid searches, repeated by whoever needed them, with raw results that still needed manual filtering.",
    built: [
      "Places-powered search (\"Painter in Ludhiana\") with results cached in Postgres — subsequent identical searches by anyone return instantly and free.",
      "A scoring model beyond raw API output: website quality, commercial fit, address quality, relevance — rolled into a composite score.",
      "Output columns matched to the team's existing Excel format for zero-friction adoption.",
    ],
    architecture: [
      "FastAPI backend (Dockerised) + React frontend; its own schema on the shared platform database, reachable from the company's cross-schema analytics chatbot.",
      "Read-through cache as the core design: the database is the API's memory.",
    ],
    ai: [],
    impact: [
      "Vendor discovery is **instant and free after first search**; scored results replace manual filtering.",
    ],
    stack: ["Python", "FastAPI", "httpx", "Supabase", "React", "Vite", "Docker", "Google Places API"],
    accent: "#0d9488",
  },
  {
    slug: "plumbline-whatsapp-gateway",
    title: "Plumbline — WhatsApp Gateway",
    short: "Self-hosted WhatsApp gateway powering the automation spine",
    tag: "Infrastructure · Messaging",
    solution: "Replaces the paid third-party WhatsApp vendor with a self-hosted gateway the company owns end-to-end",
    summary:
      "The company's WhatsApp automation ran on a paid third-party API. Plumbline replaces it: a self-hosted Baileys-based gateway with live QR pairing, session management, and a serverless proxy console — the messaging backbone behind approvals, dispatch and reminders.",
    stats: [
      { value: "₹0", label: "per-message vendor fees" },
      { value: "0", label: "secrets exposed to the browser" },
      { value: "1", label: "serverless proxy guarding the key" },
      { value: "QR", label: "pairing — a session in one scan" },
    ],
    problem:
      "Every approval, reminder and dispatch flowed through a paid per-message WhatsApp vendor — recurring cost, rate limits, and a dependency the company didn't control.",
    built: [
      "Self-hosted gateway on Baileys with live QR pairing, session CRUD and health monitoring.",
      "A single-file, no-build dashboard console for managing sessions — deployable anywhere.",
      "Serverless proxy (/api/gw) that injects the gateway key server-side, so the browser never holds a secret.",
    ],
    architecture: [
      "Vercel serverless functions front the gateway; the dashboard talks only to the proxy.",
      "Drop-in replacement design: existing n8n workflows and system webhooks keep their contracts unchanged.",
    ],
    ai: [],
    impact: [
      "The WhatsApp automation spine — approvals, reminders, dispatch across every system — runs on **infrastructure the company owns**.",
      "**Recurring vendor fees eliminated**; internal automation is no longer metered per message.",
    ],
    stack: ["Node.js", "Baileys", "Vercel Serverless", "JavaScript", "WhatsApp"],
    accent: "#16a34a",
  },
  {
    slug: "boq-items-agent",
    title: "BOQ Items Agent",
    short: "Computer vision that reads 2D plans into quantities",
    tag: "AI · Computer Vision",
    solution: "Turns 2D architectural plans into structured, auditable quantity takeoffs — no manual measuring",
    summary:
      "An AI quantity-takeoff pipeline: YOLOv8 segmentation and Tesseract OCR read 2D architectural plans, auto-calibrate scale from the plan's own dimension annotations, and measure walls into structured BOQ quantities — every number carrying an audit trail.",
    stats: [
      { value: "2D → BOQ", label: "plans to structured quantities" },
      { value: "auto", label: "scale calibration from plan annotations" },
      { value: "100%", label: "computed quantities with audit trails" },
      { value: "custom", label: "YOLOv8 training pipeline included" },
    ],
    problem:
      "Quantity takeoff from 2D plans is slow, manual and unauditable — an estimator with a scale rule, re-measuring what the drawing already says.",
    built: [
      "Detection and reading: YOLOv8 segmentation for plan elements, Tesseract OCR for dimension annotations.",
      "Automatic scale calibration from the plan's own dimension text — no manual scale entry.",
      "Flood-fill wall masking and skeletonization-based measurement to compute lengths and areas.",
      "Debug overlays and per-quantity audit trails, plus a companion tool exporting plans into structured Excel BOQs.",
      "Model training scripts so the detector keeps improving on the company's own drawing styles.",
    ],
    architecture: [
      "Python pipeline: OpenCV preprocessing → YOLOv8 inference → OCR → geometric measurement → structured output.",
    ],
    ai: [
      "Custom-trained YOLOv8 segmentation rather than a generic model — tuned to architectural drawing conventions.",
      "Every extracted quantity is explainable: overlays show exactly which pixels produced which number.",
    ],
    impact: [
      "Takeoffs that took an estimator **hours become minutes**, with quantities that can be audited line by line.",
    ],
    stack: ["Python", "YOLOv8", "OpenCV", "Tesseract OCR"],
    accent: "#ea580c",
  },
];
