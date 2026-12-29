/** Drawings for the home page slides. The dashed lines move, unless the visitor prefers less motion. */
export type Scene = "infrastructure" | "automation" | "software";

const panel = { fill: "#122B32", stroke: "#02F5A1", strokeOpacity: 0.7, strokeWidth: 1.5 };
const text = { fill: "#87A6AA", fillOpacity: 0.6 };
const accent = "#3DF6B7";
const flow = { stroke: "#02F5A1", strokeWidth: 2, strokeDasharray: "6 6", className: "flow-dash" };
const label = { fill: "#DCEAEA", fontSize: 13, fontWeight: 600 };

const scenes: Record<Scene, React.ReactNode> = {
  // Domain, certificate and hosting around one website
  infrastructure: (
    <>
      <path d="M88 78V112M200 78V112M312 78V112" {...flow} />
      {[
        { x: 40, name: "Domain" },
        { x: 152, name: "DNS" },
        { x: 264, name: "SSL" },
      ].map((b) => (
        <g key={b.name}>
          <rect x={b.x} y="34" width="96" height="44" rx="10" {...panel} />
          <circle cx={b.x + 16} cy="56" r="5" fill={accent} />
          <text x={b.x + 28} y="61" {...label}>{b.name}</text>
        </g>
      ))}
      <rect x="40" y="112" width="320" height="122" rx="12" {...panel} />
      <path d="M40 138H360" stroke="#02F5A1" strokeOpacity="0.4" />
      <g fill={accent}>
        <circle cx="56" cy="125" r="4" />
        <circle cx="69" cy="125" r="4" fillOpacity="0.6" />
        <circle cx="82" cy="125" r="4" fillOpacity="0.35" />
        <rect x="60" y="200" width="66" height="20" rx="6" />
      </g>
      <rect x="104" y="119" width="180" height="12" rx="6" fill="#1D3D44" />
      <g {...text}>
        <rect x="60" y="156" width="130" height="12" rx="5" />
        <rect x="60" y="176" width="104" height="7" rx="3" />
        <rect x="60" y="187" width="118" height="7" rx="3" />
        <rect x="236" y="154" width="104" height="66" rx="8" fillOpacity="0.25" />
      </g>
      <path d="M248 210l26-24 20 15 24-28 14 18" stroke={accent} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M200 234V258" {...flow} />
      <rect x="112" y="258" width="176" height="44" rx="10" {...panel} />
      <circle cx="134" cy="280" r="5" fill={accent} />
      <text x="150" y="285" {...label}>Hosting on Vercel</text>
    </>
  ),
  // An enquiry is sorted, a draft is written, a person checks it
  automation: (
    <>
      <path d="M126 88H160M240 88H274M314 128V196M274 236H240M160 236H126" {...flow} />
      <rect x="40" y="52" width="86" height="72" rx="10" {...panel} />
      <path d="M58 72h50v32H58zM58 74l25 18 25-18" stroke={accent} strokeWidth="2" strokeLinejoin="round" />
      <rect x="160" y="52" width="80" height="72" rx="10" {...panel} />
      <path d="M176 88h16M192 88l14-16h14M192 88l14 16h14" stroke={accent} strokeWidth="2" strokeLinecap="round" />
      <rect x="274" y="48" width="86" height="80" rx="10" {...panel} />
      <g {...text}>
        <rect x="290" y="66" width="54" height="7" rx="3" />
        <rect x="290" y="80" width="44" height="7" rx="3" />
        <rect x="290" y="94" width="54" height="7" rx="3" />
        <rect x="290" y="108" width="32" height="7" rx="3" />
      </g>
      <circle cx="317" cy="236" r="40" {...panel} />
      <circle cx="317" cy="224" r="11" fill={accent} />
      <path d="M298 256a19 17 0 0 1 38 0z" fill={accent} />
      <rect x="160" y="200" width="80" height="72" rx="10" {...panel} />
      <path d="M182 237l13 14 25-29" stroke={accent} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="40" y="200" width="86" height="72" rx="10" {...panel} />
      <path d="M62 238l46-20-14 40-12-14z" stroke={accent} strokeWidth="2" strokeLinejoin="round" />
      <g {...label} textAnchor="middle" fontSize="12">
        <text x="83" y="146">Enquiry</text>
        <text x="200" y="146">Sorted</text>
        <text x="372" y="166" textAnchor="end">Draft</text>
        <text x="317" y="297">Person</text>
        <text x="200" y="294">Approved</text>
        <text x="83" y="294">Sent</text>
      </g>
    </>
  ),
  // Two products in development on one open source base
  software: (
    <>
      <path d="M122 152V190M278 152V190" {...flow} />
      <rect x="40" y="44" width="152" height="108" rx="12" {...panel} />
      <text x="56" y="70" {...label} fill={accent}>Accounting</text>
      <g {...text}>
        <rect x="56" y="86" width="72" height="7" rx="3" />
        <rect x="148" y="86" width="28" height="7" rx="3" />
        <rect x="56" y="102" width="58" height="7" rx="3" />
        <rect x="148" y="102" width="28" height="7" rx="3" />
      </g>
      <path d="M56 118H176" stroke="#02F5A1" strokeOpacity="0.4" />
      <text x="56" y="138" fill="#DCEAEA" fontSize="11">In development</text>
      <rect x="208" y="44" width="152" height="108" rx="12" {...panel} />
      <text x="224" y="70" {...label} fill={accent}>Payroll</text>
      <circle cx="234" cy="97" r="10" fill="#1D3D44" />
      <circle cx="234" cy="94" r="3.5" fill={accent} />
      <path d="M228 103a6 5 0 0 1 12 0z" fill={accent} />
      <g {...text}>
        <rect x="254" y="88" width="88" height="7" rx="3" />
        <rect x="254" y="101" width="60" height="7" rx="3" />
      </g>
      <path d="M224 118H344" stroke="#02F5A1" strokeOpacity="0.4" />
      <text x="224" y="138" fill="#DCEAEA" fontSize="11">In development</text>
      <rect x="40" y="190" width="320" height="46" rx="12" fill="#1D3D44" />
      <text x="200" y="218" {...label} textAnchor="middle">ERPNext and Frappe HR</text>
      <rect x="40" y="246" width="320" height="46" rx="12" fill="#0C2228" stroke="#1D3D44" />
      <text x="200" y="274" {...label} textAnchor="middle">Frappe Framework</text>
    </>
  ),
};

export default function HeroScene({ scene }: { scene: Scene }) {
  return (
    <svg
      viewBox="28 28 344 284"
      className="h-auto w-full"
      fill="none"
      aria-hidden="true"
      fontFamily="var(--font-geist-sans), sans-serif"
    >
      {scenes[scene]}
    </svg>
  );
}
