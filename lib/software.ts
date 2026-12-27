/**
 * The software in development, in one place.
 * Move a line from `planned` to `inTesting` only after it has run in a test
 * and the owner has confirmed it.
 */
export type SoftwareProduct = {
  id: string;
  name: string;
  summary: string;
  inTesting: string[];
  planned: string[];
};

export const STATE_TODAY =
  "In private testing with synthetic data. Not available to buy, and not used for a real payroll.";

export const softwareProducts: SoftwareProduct[] = [
  {
    id: "accounting",
    name: "Qzenta Accounting",
    summary:
      "Accounting software for South African small businesses, built on ERPNext and the Frappe Framework.",
    inTesting: [],
    planned: [
      "Import of bank statements, matched to invoices and payments",
      "AI-assisted checks that point out unusual entries for a person to review",
      "VAT201 figures prepared for a person to check, with a record of changes",
      "Separate access for each company's books",
    ],
  },
  {
    id: "payroll",
    name: "Qzenta Payroll & HR",
    summary: "Payroll software for South African employers, built on Frappe HR and ERPNext.",
    inTesting: [],
    planned: [
      "PAYE, UIF and SDL calculation, and figures for the monthly EMP201",
      "Payslips and employee records, with access limited by role and company",
      "Payroll journals posted to Qzenta Accounting",
      "ETI calculation and year-end reports",
    ],
  },
];

export type OpenSourceProject = {
  name: string;
  use: string;
  licence: string;
  href: string;
};

/** What the software in development stands on. */
export const softwareBase: OpenSourceProject[] = [
  {
    name: "Frappe Framework",
    use: "The base: records, forms, users and permissions",
    licence: "MIT",
    href: "https://github.com/frappe/frappe",
  },
  {
    name: "ERPNext",
    use: "Accounting and business records",
    licence: "GNU GPL v3",
    href: "https://github.com/frappe/erpnext",
  },
  {
    name: "Frappe HR",
    use: "Employees, leave and payroll",
    licence: "GNU GPL v3",
    href: "https://github.com/frappe/hrms",
  },
];

/** What this website is built with. */
export const websiteBase: OpenSourceProject[] = [
  {
    name: "Next.js",
    use: "Website framework",
    licence: "MIT",
    href: "https://github.com/vercel/next.js",
  },
  {
    name: "React",
    use: "User interface",
    licence: "MIT",
    href: "https://github.com/facebook/react",
  },
  {
    name: "Tailwind CSS",
    use: "Styling",
    licence: "MIT",
    href: "https://github.com/tailwindlabs/tailwindcss",
  },
  {
    name: "TypeScript",
    use: "Programming language",
    licence: "Apache 2.0",
    href: "https://github.com/microsoft/TypeScript",
  },
  {
    name: "Lucide",
    use: "Icons",
    licence: "ISC",
    href: "https://github.com/lucide-icons/lucide",
  },
  {
    name: "Geist",
    use: "Typeface",
    licence: "SIL Open Font License",
    href: "https://github.com/vercel/geist-font",
  },
];
