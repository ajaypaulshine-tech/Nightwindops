/** Company details and shared page copy. */
export const COMPANY = {
  name: "NightWind Ops",
  phone: "+91 8075943640",
  email: "contact@nightwindops.com",
  /** Web3Forms access key for the contact form (web3forms.com). While empty, the form opens the visitor's email app. */
  formKey: "d3ff6081-0a97-4d1a-947f-4c6182b6293f",
  discord: "https://discord.gg/nightwindops",
};

/** Page titles live in each page's index.html; paths must match the inputs in vite.config.ts. */
export const NAV = [
  { href: "/strata-books/", label: "STRATA-Books" },
  { href: "/strata-pulse/", label: "STRATA-Pulse" },
  { href: "/cyber-security/", label: "Cyber Security" },
  { href: "/ai-solutions/", label: "AI & Apps" },
  { href: "/contact/", label: "Contact" },
];

/**
 * Add clients who have agreed to be named, e.g. { name: "Acme Trading", logo: "/clients/acme.svg" }.
 * While this is empty the home page shows SECTORS instead.
 */
export const CLIENTS: { name: string; logo?: string }[] = [];

export const SECTORS = [
  ["Trading and contracting", "Quotes, deliveries, stock and the cost of every job."],
  ["Groups of companies", "Several businesses, each with its own staff, under one roof."],
  ["Shift-based teams", "Retail, facilities and manufacturing, where hours matter."],
];

export const BOOKS_FEATURES = [
  ["Sales", "Quotations, proforma and tax invoices, delivery notes, credit notes, receipts"],
  ["Purchases", "Purchase orders, vendor bills, returns and vendor payments"],
  ["Banking", "Cash and bank accounts, transfers and reconciliation"],
  ["Inventory", "Item master, stock adjustments and item ledger at average cost"],
  ["Accounting", "Chart of accounts, journals, period lock and data import"],
  ["Reports", "Trial balance, balance sheet, ageing and job costing"],
];

export const PULSE_FEATURES = [
  ["Devices", "Your biometric punch devices, with their status and punch logs."],
  ["Attendance", "Late arrivals, early exits and overtime, worked out from raw punches."],
  ["Shifts", "Timings, grace periods, weekends and public holidays, set once."],
  ["Leave", "Casual, sick and earned leave, with balances for the year."],
  ["Requests", "HR raises a missing punch or a correction. An administrator approves it."],
  ["Branches", "One company, several sub-companies, each with its own staff."],
];

export const SECURITY = [
  {
    name: "Test",
    text: "Find the way in before someone else does.",
    items: ["Web, mobile and API testing", "Network testing", "Red team assessments", "Phishing simulation"],
  },
  {
    name: "Monitor",
    text: "Know what is exposed, and who is talking about it.",
    items: ["Attack surface monitoring", "Dark web and OSINT", "Threat intelligence", "Impersonation takedown"],
  },
  {
    name: "Respond",
    text: "Contain the incident. Then learn from it.",
    items: ["Incident response", "Digital forensics", "Recovery support", "Employee training"],
  },
  {
    name: "Comply",
    text: "Walk into the audit with the evidence in hand.",
    items: ["SOC 2 preparation", "ISO 27001, CIS and NIST gaps", "Vulnerability audit", "Policies and controls"],
  },
];

export const ENGAGEMENT = [
  ["Scope", "Systems, limits, dates and contacts, agreed in writing."],
  ["Test", "Manual testing, inside the agreed windows."],
  ["Report", "Every finding with its risk, evidence and fix."],
  ["Retest", "We check your fixes and update the report."],
];

export const AI_SOLUTIONS = [
  ["AI agents", "Carry out multi-step tasks across the tools your team already uses."],
  ["Process automation", "Documents, emails, reports and approvals, moved along without the retyping."],
  ["Company assistants", "Answers from your own documents and data, for staff or for customers."],
  ["AI in your product", "OpenAI, Gemini or Claude, built into the software you already have."],
  ["Data and forecasting", "Dashboards, predictions and recommendations from the numbers you collect."],
  ["AI strategy", "Where AI will pay off for you, where it won’t, and what to do first."],
];

export const APPS = [
  ["Web applications", "Customer portals, dashboards and the internal systems that run your day."],
  ["Mobile apps", "For customers or for teams in the field, connected to the same data."],
  ["SaaS platforms", "Multi-company products with roles, subscriptions and admin tools."],
  ["Integrations", "Payment gateways, devices, messaging and accounting, talking to each other."],
];

export const PROJECT_STEPS = [
  ["Discover", "We sit with the people who will use it."],
  ["Design", "Screens you can try before we write code."],
  ["Build", "Short cycles, each ending in something that works."],
  ["Support", "Launch, training and looking after it."],
];

/** `key` is what /contact/?interest=... preselects. */
export const INTERESTS = [
  { key: "books", label: "STRATA-Books demo" },
  { key: "pulse", label: "STRATA-Pulse demo" },
  { key: "security", label: "Cyber security" },
  { key: "ai", label: "AI solutions" },
  { key: "apps", label: "Web or mobile app" },
  { key: "other", label: "Something else" },
];
