"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import {
  Globe,
  Server,
  Building2,
  KeyRound,
  Rocket,
  ListChecks,
  GitFork,
  Users,
  Briefcase,
  Layers,
  Link2,
  ShieldCheck,
  Sparkles,
  Bot,
  Zap,
  X,
  Menu,
} from "lucide-react";
import { rand, servicePrices } from "@/lib/pricing";

type SubItem = {
  href: string;
  label: string;
  description: string;
  price?: string;
  Icon: React.ElementType;
};

type NavItem = {
  href: string;
  label: string;
  submenu?: SubItem[];
};

const mainNavItems: NavItem[] = [
  {
    href: "/solutions",
    label: "Solutions",
    submenu: [
      {
        href: "/solutions#web",
        label: "Website Engineering",
        description: "Next.js sites on Vercel, DNS on Cloudflare",
        price: `from ${rand(servicePrices.website)}`,
        Icon: Globe,
      },
      {
        href: "/solutions#domains",
        label: "Managed Hosting & Vercel",
        description: "Hosting on Vercel, updates and regular checks",
        price: `from ${rand(servicePrices.hosting)}/mo`,
        Icon: Server,
      },
      {
        href: "/solutions#domains",
        label: "Domain Registration & DNS",
        description: "Register, configure, and maintain your domains end-to-end",
        price: `from ${rand(servicePrices.domain)}`,
        Icon: Link2,
      },
      {
        href: "/solutions#domains",
        label: "SSL & DNS Settings",
        description: "Certificates and DNS records kept in order",
        price: "included",
        Icon: ShieldCheck,
      },
      {
        href: "/solutions#industries",
        label: "Sector Solutions",
        description: "Websites for professional services, property & NGOs",
        Icon: Building2,
      },
      {
        href: "/tools",
        label: "Free Tools",
        description: "Check who owns your domain, code and logins",
        price: "free",
        Icon: KeyRound,
      },
    ],
  },
  {
    href: "/ai-automation",
    label: "AI & Automation",
    submenu: [
      {
        href: "/ai-automation#agents",
        label: "AI Agents",
        description: "Enquiries, proposal drafts, deadline reminders & custom",
        price: `from ${rand(servicePrices.agents)}`,
        Icon: Bot,
      },
      {
        href: "/ai-automation#workflows",
        label: "n8n Workflow Pipelines",
        description: "Automated follow-ups, admin tasks and system integrations",
        price: `from ${rand(servicePrices.workflows)}`,
        Icon: Zap,
      },
      {
        href: "/#assessment",
        label: "AI Business Assessment",
        description: "See where automation could save you time",
        price: "free",
        Icon: Sparkles,
      },
    ],
  },
  {
    href: "/business-software",
    label: "Business Software",
    submenu: [
      {
        href: "/business-software",
        label: "Business Software Overview",
        description: "Accounting and payroll software in development",
        Icon: Layers,
      },
      {
        href: "/business-software#accounting",
        label: "Qzenta Accounting",
        description: "Accounting software built on ERPNext [In Development]",
        Icon: Briefcase,
      },
      {
        href: "/business-software#payroll",
        label: "Qzenta Payroll & HR",
        description: "Payroll software built on Frappe HR [In Development]",
        Icon: Users,
      },
      {
        href: "/products",
        label: "Products in Development",
        description: "What is in development and what is planned",
        Icon: Rocket,
      },
      {
        href: "/how-we-build",
        label: "How We Build",
        description: "Six principles for software that handles money",
        Icon: ListChecks,
      },
      {
        href: "/open-source",
        label: "Open Source",
        description: "What we build on, with licences and credit",
        Icon: GitFork,
      },
    ],
  },
  {
    href: "/pricing",
    label: "Pricing",
  },
  {
    href: "/portfolio",
    label: "Portfolio",
  },
  {
    href: "/insights",
    label: "Insights",
  },
];

const utilityLeftItems: NavItem[] = [
  { href: "/about", label: "About" },
  { href: "/portfolio", label: "Projects" },
  { href: "/insights", label: "Insights" },
];

function gridConfig(n: number) {
  if (n <= 2) return "grid-cols-1 sm:grid-cols-2 max-w-md";
  if (n === 3) return "grid-cols-1 sm:grid-cols-3 max-w-2xl";
  if (n === 4) return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 max-w-4xl";
  if (n === 5) return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 max-w-5xl";
  return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-4xl";
}

export default function Nav() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setOpenMenu(null);
    setMobileOpen(false);
  }

  const toggleMenu = (label: string) =>
    setOpenMenu((prev) => (prev === label ? null : label));

  const activeItem = openMenu ? mainNavItems.find((n) => n.label === openMenu) : null;

  return (
    <header ref={headerRef} className="sticky top-0 z-50 bg-white border-b border-slate-100 shadow-sm">
      {/* Top Utility Bar */}
      <div className="hidden lg:block border-b border-onyx-800 bg-onyx-950 text-onyx-300">
        <div className="max-w-[84rem] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-8 text-xs">
          <div className="flex items-center gap-3">
            <span className="text-slate-300 font-medium">CIPC Registered (22 May 2026)</span>
            <span className="text-slate-600">&middot;</span>
            <span>Johannesburg, South Africa</span>
          </div>
          <div className="flex items-center gap-4">
            <nav aria-label="More pages" className="flex items-center gap-3">
              {utilityLeftItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="hover:text-slate-200 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <span className="text-slate-600">&middot;</span>
            <a
              href="mailto:info@qzenta.com"
              className="text-spring-400 hover:text-spring-300 font-medium transition-colors"
            >
              info@qzenta.com
            </a>
            <span className="text-slate-600">&middot;</span>
            <a
              href="https://github.com/qzenta"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-200 transition-colors"
            >
              GitHub: @qzenta
            </a>
          </div>
        </div>
      </div>

      {/* Main Brand Bar */}
      <div className="max-w-[84rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="shrink-0 flex items-center leading-none" onClick={() => setOpenMenu(null)}>
            <Image
              src="/brand/logo-wordmark.svg"
              alt="Qzenta, quietly excellent"
              width={134}
              height={44}
              className="h-12 lg:h-14 w-auto -ml-1.5"
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <nav aria-label="Main" className="hidden lg:flex items-stretch gap-1">
            {mainNavItems.map((item) =>
              item.submenu ? (
                <button
                  key={item.label}
                  onClick={() => toggleMenu(item.label)}
                  aria-expanded={openMenu === item.label}
                  className={`font-medium transition-colors whitespace-nowrap flex items-center gap-1 text-sm px-3 py-2 ${
                    isActive(item.href) || openMenu === item.label
                      ? "text-spring-800"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {item.label}
                  <svg
                    className={`w-3 h-3 transition-transform duration-200 ${
                      openMenu === item.label ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpenMenu(null)}
                  className={`font-medium transition-colors whitespace-nowrap text-sm px-3 py-2 flex items-center ${
                    isActive(item.href) ? "text-spring-800" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {item.label}
                </Link>
              )
            )}

            <Link
              href="/contact"
              onClick={() => setOpenMenu(null)}
              className="ml-3 self-center text-sm font-semibold px-4 py-2 rounded-lg bg-spring-500 hover:bg-spring-600 text-onyx-950 transition-colors whitespace-nowrap shadow-sm"
            >
              Get in Touch
            </Link>
          </nav>

          {/* Mobile hamburger */}
          <div className="lg:hidden">
            <button
              className="p-2.5 text-slate-600 hover:text-slate-900 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Flyout Panel */}
      {openMenu && activeItem?.submenu && (
        <div className="hidden lg:block border-t border-slate-100 bg-white shadow-lg animate-in fade-in duration-150">
          <div className="max-w-[84rem] mx-auto px-4 sm:px-6 lg:px-8 py-5">
            <div className={`grid gap-2 mx-auto ${gridConfig(activeItem.submenu.length)}`}>
              {activeItem.submenu.map((sub) => (
                <Link
                  key={sub.label}
                  href={sub.href}
                  onClick={() => setOpenMenu(null)}
                  className="group flex items-start gap-3 p-4 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  <span className="shrink-0 w-9 h-9 rounded-lg bg-spring-500/10 border border-spring-500/30 flex items-center justify-center text-spring-800 group-hover:bg-spring-500/20 transition-colors">
                    <sub.Icon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 group-hover:text-spring-800 transition-colors leading-snug">
                      {sub.label}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500 leading-relaxed">
                      {sub.description}
                    </p>
                    {sub.price && (
                      <p className="mt-1 text-xs font-semibold text-spring-800">{sub.price}</p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden border-t border-slate-100 pb-5 bg-white shadow-lg max-h-[calc(100dvh-4rem)] overflow-y-auto"
        >
          <div className="px-4 pt-3 pb-2">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest px-2 mb-1">
              Capabilities
            </p>
            <div className="space-y-1">
              <Link
                href="/solutions"
                onClick={() => setMobileOpen(false)}
                className="block text-base font-medium py-2.5 px-2 rounded-lg text-slate-700 hover:bg-slate-50"
              >
                Solutions (Digital Infrastructure)
              </Link>
              <Link
                href="/ai-automation"
                onClick={() => setMobileOpen(false)}
                className="block text-base font-medium py-2.5 px-2 rounded-lg text-slate-700 hover:bg-slate-50"
              >
                AI &amp; Automation (Agents &amp; Workflows)
              </Link>
              <Link
                href="/pricing"
                onClick={() => setMobileOpen(false)}
                className="block text-base font-medium py-2.5 px-2 rounded-lg text-slate-700 hover:bg-slate-50"
              >
                Pricing
              </Link>
              <Link
                href="/tools"
                onClick={() => setMobileOpen(false)}
                className="block text-base font-medium py-2.5 px-2 rounded-lg text-slate-700 hover:bg-slate-50"
              >
                Free Tools
              </Link>
              <Link
                href="/business-software"
                onClick={() => setMobileOpen(false)}
                className="block text-base font-medium py-2.5 px-2 rounded-lg text-slate-700 hover:bg-slate-50"
              >
                Business Software <span className="text-xs text-spring-800 font-semibold">(In Development)</span>
              </Link>
              <Link
                href="/products"
                onClick={() => setMobileOpen(false)}
                className="block text-base font-medium py-2.5 px-2 rounded-lg text-slate-700 hover:bg-slate-50"
              >
                Products in Development
              </Link>
              <Link
                href="/how-we-build"
                onClick={() => setMobileOpen(false)}
                className="block text-base font-medium py-2.5 px-2 rounded-lg text-slate-700 hover:bg-slate-50"
              >
                How We Build
              </Link>
              <Link
                href="/open-source"
                onClick={() => setMobileOpen(false)}
                className="block text-base font-medium py-2.5 px-2 rounded-lg text-slate-700 hover:bg-slate-50"
              >
                Open Source
              </Link>
            </div>

            <div className="my-3 border-t border-slate-100" />
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest px-2 mb-1">
              Company
            </p>
            <div className="space-y-1">
              <Link
                href="/portfolio"
                onClick={() => setMobileOpen(false)}
                className="block text-base font-medium py-2.5 px-2 rounded-lg text-slate-700 hover:bg-slate-50"
              >
                Projects &amp; Portfolio
              </Link>
              <Link
                href="/insights"
                onClick={() => setMobileOpen(false)}
                className="block text-base font-medium py-2.5 px-2 rounded-lg text-slate-700 hover:bg-slate-50"
              >
                Technical Insights
              </Link>
              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className="block text-base font-medium py-2.5 px-2 rounded-lg text-slate-700 hover:bg-slate-50"
              >
                About Qzenta
              </Link>
            </div>

            <div className="my-3 border-t border-slate-100" />
            <div className="space-y-2 pt-1">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="block text-center text-sm font-semibold px-4 py-2.5 rounded-lg bg-spring-500 hover:bg-spring-600 text-onyx-950 transition-colors"
              >
                Get in Touch
              </Link>
              <div className="text-center pt-2">
                <a
                  href="mailto:info@qzenta.com"
                  className="text-xs text-slate-500 hover:text-spring-800 font-medium"
                >
                  info@qzenta.com
                </a>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 text-center">
              <p className="text-xs text-slate-500">
                CIPC Registered (22 May 2026)
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
