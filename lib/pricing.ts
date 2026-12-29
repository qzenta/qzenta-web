/**
 * All prices on the website, in one place. Change a price here.
 * One sentence on /solutions repeats the workflow price.
 * Every figure is a published price. Anything without one is shown as quoted.
 */

export type PackageId = "starter" | "growth" | "ai-business" | "ai-workforce";

export type Package = {
  id: PackageId;
  name: string;
  /** Once-off price in rand. null: quoted after a first conversation */
  setup: number | null;
  monthly: number;
  /** True when the monthly price is a starting price */
  monthlyFrom: boolean;
  badge?: string;
  recommended?: boolean;
  summary: string;
  features: string[];
};

export const packages: Package[] = [
  {
    id: "starter",
    name: "Starter",
    setup: 8500,
    monthly: 750,
    monthlyFrom: false,
    summary: "A website, online and looked after.",
    features: [
      "Professional Next.js website",
      "Domain registration & setup",
      "Cloudflare DNS + SSL certificate",
      "Google Business Profile",
      "Monthly hosting & support",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    setup: 18000,
    monthly: 1500,
    monthlyFrom: false,
    summary: "The website, with your leads in one place.",
    features: [
      "Everything in Starter",
      "CRM setup & configuration",
      "3 automation workflows",
      "Lead capture forms",
      "Pipeline reporting",
    ],
  },
  {
    id: "ai-business",
    name: "AI Business",
    setup: 35000,
    monthly: 3000,
    monthlyFrom: false,
    badge: "Recommended",
    recommended: true,
    summary: "One AI agent for enquiries, with follow-up.",
    features: [
      "Everything in Growth",
      "AI receptionist or triage agent",
      "Automated lead follow-up",
      "WhatsApp & Brevo integration",
      "Priority technical support",
    ],
  },
  {
    id: "ai-workforce",
    name: "AI Workforce",
    setup: null,
    monthly: 6000,
    monthlyFrom: true,
    badge: "Custom",
    summary: "Several AI agents, built around your systems.",
    features: [
      "Everything in AI Business",
      "Several AI agents",
      "Custom system integrations",
      "One responsible contact person",
      "Full transformation roadmap",
    ],
  },
];

/** Starting prices of single services */
export const servicePrices = {
  website: 8500,
  hosting: 750,
  workflows: 18000,
  agents: 35000,
  domain: 150,
};

/** Shown wherever the packages are priced */
export const OUTSIDE_SERVICES =
  "Outside services, such as AI usage and WhatsApp, are not in these prices. You pay those providers yourself.";

/** Automation workflows that come with the Growth package */
export const WORKFLOWS_IN_GROWTH = 3;

export type OptionId =
  | "crm"
  | "forms"
  | "reporting"
  | "followUp"
  | "whatsapp"
  | "priority"
  | "integrations"
  | "roadmap";

export type Option = { id: OptionId; label: string; hint: string; from: PackageId };

/** Each option names the smallest package that has it */
export const options: Option[] = [
  { id: "forms", label: "Lead capture forms", hint: "Enquiries land in one place", from: "growth" },
  { id: "crm", label: "CRM setup", hint: "A list of your leads and clients", from: "growth" },
  { id: "reporting", label: "Pipeline reporting", hint: "See where each lead stands", from: "growth" },
  { id: "followUp", label: "Automated lead follow-up", hint: "A first answer goes out by itself", from: "ai-business" },
  { id: "whatsapp", label: "WhatsApp & Brevo", hint: "Messages and email connected", from: "ai-business" },
  { id: "priority", label: "Priority technical support", hint: "Your request goes first", from: "ai-business" },
  { id: "integrations", label: "Custom integrations", hint: "Your own systems connected", from: "ai-workforce" },
  { id: "roadmap", label: "Transformation roadmap", hint: "A written plan, step by step", from: "ai-workforce" },
];

export type Choice = { options: OptionId[]; workflows: number; agents: number };

const rank = (id: PackageId) => packages.findIndex((p) => p.id === id);

export type Result = {
  pack: Package;
  /** What was chosen but has no published price in this package */
  quoted: string[];
};

/** The smallest package that holds everything chosen. */
export function findPackage(choice: Choice): Result {
  let level = 0;
  for (const option of options) {
    if (choice.options.includes(option.id)) level = Math.max(level, rank(option.from));
  }
  if (choice.workflows > 0) level = Math.max(level, rank("growth"));
  if (choice.agents === 1) level = Math.max(level, rank("ai-business"));
  if (choice.agents > 1) level = Math.max(level, rank("ai-workforce"));

  const quoted =
    choice.workflows > WORKFLOWS_IN_GROWTH ? [`Workflows beyond the first ${WORKFLOWS_IN_GROWTH}`] : [];
  return { pack: packages[level], quoted };
}

/** Rand with a comma for thousands, the way the site writes prices: R8,500 */
export function rand(amount: number): string {
  return `R${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
}

/** Set-up price and monthly price added up over a number of months. null when the set-up is quoted. */
export function totalOver(pack: Package, months: number): number | null {
  return pack.setup === null ? null : pack.setup + pack.monthly * months;
}

/** The text that goes into the contact form or WhatsApp. */
export function enquiryText(choice: Choice, result: Result): string {
  const { pack, quoted } = result;
  const wanted = options.filter((o) => choice.options.includes(o.id)).map((o) => o.label);
  if (choice.workflows) wanted.push(`Automation workflows: ${choice.workflows}`);
  if (choice.agents) wanted.push(`AI agents: ${choice.agents}`);
  return [
    `I am interested in the ${pack.name} package.`,
    `Price shown: ${pack.setup === null ? "set-up quoted" : `${rand(pack.setup)} once-off`}, ${
      pack.monthlyFrom ? "from " : ""
    }${rand(pack.monthly)} a month.`,
    ...(wanted.length ? [`What I chose: ${wanted.join(", ")}.`] : []),
    ...(quoted.length ? [`To be quoted: ${quoted.join(", ")}.`] : []),
    "",
    "About my business: ",
  ].join("\n");
}

/** Where a choice waits until the contact form picks it up. Stays in this browser tab. */
export const CHOICE_KEY = "qzenta-package-choice";
