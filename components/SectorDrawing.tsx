/** Own line drawings for the sector cards, in the same style as HeroPattern. */

export type Sector = "professional" | "property" | "saas" | "ngo" | "payroll";

const line = { stroke: "#02F5A1", strokeOpacity: 0.55, strokeWidth: 1.5 };
const panel = { fill: "#122B32", stroke: "#02F5A1", strokeOpacity: 0.7, strokeWidth: 1.5 };
const text = { fill: "#87A6AA", fillOpacity: 0.6 };
const accent = "#3DF6B7";

function Person({ x, y, active = false }: { x: number; y: number; active?: boolean }) {
  return (
    <g>
      <circle cx={x} cy={y} r="19" {...panel} />
      <circle cx={x} cy={y - 5} r="5" fill={active ? accent : "#87A6AA"} />
      <path d={`M${x - 9} ${y + 10}a9 8 0 0 1 18 0z`} fill={active ? accent : "#87A6AA"} />
    </g>
  );
}

function Envelope({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x} y={y} width="76" height="52" rx="8" {...panel} />
      <path d={`M${x + 6} ${y + 8}l32 23 32-23`} stroke={accent} strokeWidth="1.5" />
    </g>
  );
}

const drawings: Record<Sector, React.ReactNode> = {
  // A contact form that arrives in the inbox
  professional: (
    <>
      <path d="M232 130H284" {...line} />
      <path d="M277 123l8 7-8 7" stroke={accent} strokeWidth="1.5" />
      <rect x="112" y="52" width="120" height="156" rx="10" {...panel} />
      <rect x="128" y="70" width="48" height="6" rx="3" {...text} />
      <rect x="128" y="86" width="88" height="18" rx="4" stroke="#87A6AA" strokeOpacity="0.5" />
      <rect x="128" y="112" width="88" height="18" rx="4" stroke="#87A6AA" strokeOpacity="0.5" />
      <rect x="128" y="138" width="88" height="24" rx="4" stroke="#87A6AA" strokeOpacity="0.5" />
      <rect x="128" y="174" width="52" height="18" rx="5" fill={accent} />
      <Envelope x={292} y={104} />
    </>
  ),
  // An enquiry about a house goes to the right person
  property: (
    <>
      <path d="M232 138H286V74H324M286 138H324M286 138V202H324" {...line} />
      <path d="M112 118l60-48 60 48" stroke={accent} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M126 112v84h92v-84l-46-37z" {...panel} />
      <rect x="160" y="152" width="24" height="44" rx="2" fill={accent} fillOpacity="0.85" />
      <rect x="138" y="124" width="18" height="16" rx="2" {...text} />
      <rect x="188" y="124" width="18" height="16" rx="2" {...text} />
      <Person x={343} y={74} />
      <Person x={343} y={138} active />
      <Person x={343} y={202} />
    </>
  ),
  // A change is built on a branch, checked and merged
  saas: (
    <>
      <path d="M100 178H380" {...line} />
      <path d="M148 178c22 0 18-78 44-78h92c26 0 22 78 44 78" {...line} />
      <g {...panel}>
        <circle cx="112" cy="178" r="10" />
        <circle cx="148" cy="178" r="10" />
        <circle cx="206" cy="100" r="10" />
        <circle cx="328" cy="178" r="10" />
        <circle cx="366" cy="178" r="10" />
      </g>
      <circle cx="112" cy="178" r="4" fill={accent} />
      <circle cx="148" cy="178" r="4" fill={accent} />
      <circle cx="206" cy="100" r="4" fill={accent} />
      <circle cx="328" cy="178" r="4" fill={accent} />
      <circle cx="366" cy="178" r="4" fill={accent} />
      <rect x="238" y="76" width="48" height="48" rx="10" {...panel} />
      <path d="M251 101l8 8 15-17" stroke={accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  // A newsletter that reaches the members
  ngo: (
    <>
      <path d="M240 130L142 76M240 130L128 142M240 130L152 202M240 130L338 76M240 130L352 142M240 130L328 202" {...line} />
      <Envelope x={202} y={104} />
      <Person x={142} y={76} />
      <Person x={124} y={142} active />
      <Person x={152} y={204} />
      <Person x={338} y={76} active />
      <Person x={356} y={142} />
      <Person x={328} y={204} />
    </>
  ),
  // Employee records behind a lock
  payroll: (
    <>
      <rect x="112" y="52" width="176" height="156" rx="10" {...panel} />
      {[84, 130, 176].map((y) => (
        <g key={y}>
          <circle cx="138" cy={y} r="10" fill="#1D3D44" />
          <circle cx="138" cy={y - 3} r="3" fill={accent} />
          <path d={`M132 ${y + 6}a6 5 0 0 1 12 0z`} fill={accent} />
          <rect x="160" y={y - 8} width="70" height="6" rx="3" {...text} />
          <rect x="160" y={y + 4} width="44" height="6" rx="3" {...text} />
        </g>
      ))}
      <path d="M126 107H274M126 153H232" stroke="#1D3D44" />
      <path d="M284 132v-14a24 24 0 0 1 48 0v14" stroke={accent} strokeWidth="3" />
      <rect x="268" y="132" width="80" height="64" rx="10" {...panel} />
      <circle cx="308" cy="159" r="6" fill={accent} />
      <path d="M308 163v13" stroke={accent} strokeWidth="3" strokeLinecap="round" />
    </>
  ),
};

const frame = "absolute inset-0 h-full w-full";

export default function SectorDrawing({ sector }: { sector: Sector }) {
  return (
    <>
      {/* The grid fills the box; the drawing scales down instead of being cut off */}
      <svg
        aria-hidden="true"
        className={frame}
        viewBox="0 0 480 260"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <g stroke="#1D3D44" strokeOpacity="0.7">
          {[40, 85, 130, 175, 220].map((y) => (
            <path key={y} d={`M0 ${y}H480`} />
          ))}
          {[60, 120, 180, 240, 300, 360, 420].map((x) => (
            <path key={x} d={`M${x} 0V260`} />
          ))}
        </g>
      </svg>
      <svg aria-hidden="true" className={frame} viewBox="0 0 480 260" fill="none">
        {drawings[sector]}
      </svg>
    </>
  );
}
