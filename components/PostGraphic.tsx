/** Own drawings for the articles, one each. Used on the cards and at the top of the article. */

const ink = "#F2F8F7";
const soft = "#DCEAEA";
const accent = "#02F5A1";
const panel = { fill: "#122B32", stroke: accent, strokeOpacity: 0.65, strokeWidth: 2 };
const flow = { stroke: accent, strokeWidth: 2.5, strokeDasharray: "7 7" };

function Label({
  x,
  y,
  children,
  size = 22,
  fill = ink,
  anchor = "middle",
}: {
  x: number;
  y: number;
  children: React.ReactNode;
  size?: number;
  fill?: string;
  anchor?: "start" | "middle" | "end";
}) {
  return (
    <text x={x} y={y} fontSize={size} fontWeight="600" fill={fill} textAnchor={anchor}>
      {children}
    </text>
  );
}

type Graphic = { alt: string; drawing: React.ReactNode };

const graphics: Record<string, Graphic> = {
  "why-we-build-business-software-on-open-source": {
    alt: "Three layers. Frappe Framework at the base, ERPNext and Frappe HR above it, and controls, testing, setup and support from Qzenta on top.",
    drawing: (
      <>
        <rect x="60" y="28" width="520" height="80" rx="14" fill={accent} />
        <Label x={320} y={62} fill="#07191E" size={24}>Qzenta adds</Label>
        <Label x={320} y={91} fill="#07191E" size={20}>Controls, testing, setup, support</Label>
        <rect x="60" y="122" width="253" height="76" rx="14" {...panel} />
        <rect x="327" y="122" width="253" height="76" rx="14" {...panel} />
        <Label x={186} y={168}>ERPNext</Label>
        <Label x={453} y={168}>Frappe HR</Label>
        <rect x="60" y="212" width="520" height="76" rx="14" {...panel} />
        <Label x={320} y={258}>Frappe Framework</Label>
      </>
    ),
  },
  "who-owns-your-domain-code-and-logins": {
    alt: "Domain, code and logins, each connected to one owner: your company.",
    drawing: (
      <>
        <path d="M130 116V160H510V116M320 116V196" {...flow} />
        {[
          { x: 50, name: "Domain" },
          { x: 240, name: "Code" },
          { x: 430, name: "Logins" },
        ].map((b) => (
          <g key={b.name}>
            <rect x={b.x} y="36" width="160" height="80" rx="14" {...panel} />
            <Label x={b.x + 80} y={84} size={24}>{b.name}</Label>
          </g>
        ))}
        <rect x="170" y="196" width="300" height="88" rx="14" fill={accent} />
        <circle cx="216" cy="240" r="17" stroke="#07191E" strokeWidth="5" />
        <path d="M232 246l22 14M242 252l-6 10" stroke="#07191E" strokeWidth="5" strokeLinecap="round" />
        <Label x={358} y={248} fill="#07191E" size={24}>Your company</Label>
      </>
    ),
  },
  "sme-dedicated-it-partner": {
    alt: "What needs attention in a year: updates every month, a look at who has access twice a year, and the domain renewal once a year.",
    drawing: (
      <>
        {[
          { y: 58, name: "Updates", on: () => true },
          { y: 138, name: "Access", on: (m: number) => m === 5 || m === 11 },
          { y: 218, name: "Domain", on: (m: number) => m === 8 },
        ].map((row) => (
          <g key={row.name}>
            <Label x={40} y={row.y + 32} anchor="start">{row.name}</Label>
            {Array.from({ length: 12 }, (_, m) => (
              <rect
                key={m}
                x={160 + m * 37}
                y={row.y}
                width="29"
                height="44"
                rx="8"
                fill={row.on(m) ? accent : "#122B32"}
                stroke={accent}
                strokeOpacity="0.45"
              />
            ))}
          </g>
        ))}
        <Label x={160} y={40} anchor="start" size={18} fill={soft}>January</Label>
        <Label x={596} y={40} anchor="end" size={18} fill={soft}>December</Label>
      </>
    ),
  },
  "cloudflare-free-website-security": {
    alt: "With the proxy on, a visitor goes through Cloudflare, which caches and filters, to your website. With DNS only, the visitor goes straight to your website.",
    drawing: (
      <>
        <path d="M150 104H234M406 104H490" {...flow} />
        <path d="M88 148V236H552V148" stroke="#87A6AA" strokeWidth="2.5" />
        <circle cx="96" cy="104" r="46" {...panel} />
        <circle cx="96" cy="92" r="12" fill={accent} />
        <path d="M74 126a22 18 0 0 1 44 0z" fill={accent} />
        <rect x="234" y="48" width="172" height="112" rx="16" fill={accent} />
        <Label x={320} y={92} fill="#07191E">Cloudflare</Label>
        <Label x={320} y={126} fill="#07191E" size={19}>cache, filter</Label>
        <rect x="490" y="58" width="116" height="90" rx="12" {...panel} />
        <path d="M490 82H606" stroke={accent} strokeOpacity="0.5" strokeWidth="2" />
        <circle cx="504" cy="70" r="4" fill={accent} />
        <Label x={548} y={122} size={20}>Website</Label>
        <rect x="236" y="212" width="168" height="48" rx="12" fill="#07191E" stroke="#87A6AA" strokeWidth="2" />
        <Label x={320} y={243} size={20} fill={soft}>DNS only</Label>
      </>
    ),
  },
  "registration-to-go-live-south-africa": {
    alt: "Six steps in order: domain, DNS, hosting, email, search and going live.",
    drawing: (
      <>
        <path d="M120 88H520V216H120" stroke={accent} strokeOpacity="0.6" strokeWidth="3" />
        {[
          { x: 40, y: 48, name: "1 Domain" },
          { x: 240, y: 48, name: "2 DNS" },
          { x: 440, y: 48, name: "3 Hosting" },
          { x: 440, y: 176, name: "4 Email" },
          { x: 240, y: 176, name: "5 Search" },
          { x: 40, y: 176, name: "6 Live" },
        ].map((b, i) => (
          <g key={b.name}>
            <rect x={b.x} y={b.y} width="160" height="80" rx="14" {...(i === 5 ? { fill: accent } : panel)} />
            <Label x={b.x + 80} y={b.y + 49} size={24} fill={i === 5 ? "#07191E" : ink}>{b.name}</Label>
          </g>
        ))}
      </>
    ),
  },
};

export default function PostGraphic({ slug, decorative = false }: { slug: string; decorative?: boolean }) {
  const graphic = graphics[slug];
  if (!graphic) return null;
  return (
    <div className="dark-grid bg-onyx-900">
      <svg
        viewBox="0 0 640 316"
        className="block h-auto w-full"
        fill="none"
        fontFamily="var(--font-geist-sans), sans-serif"
        {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": graphic.alt })}
      >
        {graphic.drawing}
      </svg>
    </div>
  );
}
