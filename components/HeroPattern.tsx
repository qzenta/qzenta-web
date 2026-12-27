/** Own line drawings for page heads, used instead of stock photos. */

export type HeroDrawing = "network" | "hosting" | "workflow";

const line = { stroke: "#02F5A1", strokeOpacity: 0.55, strokeWidth: 1.5 };
const panel = { fill: "#122B32", stroke: "#02F5A1", strokeOpacity: 0.7, strokeWidth: 1.5 };
const text = { fill: "#87A6AA", fillOpacity: 0.6 };
const accent = "#3DF6B7";

const drawings: Record<HeroDrawing, React.ReactNode> = {
  network: (
    <>
      <g {...line}>
        <path d="M240 190H360V130H480V70H600" />
        <path d="M240 190H360V250H600" />
        <path d="M480 130H600V190" />
      </g>
      <g {...panel}>
        <rect x="206" y="172" width="68" height="36" rx="8" />
        <rect x="446" y="112" width="68" height="36" rx="8" />
        <rect x="566" y="52" width="68" height="36" rx="8" />
        <rect x="566" y="172" width="68" height="36" rx="8" />
        <rect x="566" y="232" width="68" height="36" rx="8" />
      </g>
      <g fill={accent}>
        <circle cx="222" cy="190" r="4" />
        <circle cx="462" cy="130" r="4" />
        <circle cx="582" cy="70" r="4" />
        <circle cx="582" cy="190" r="4" />
        <circle cx="582" cy="250" r="4" />
      </g>
      <g {...text}>
        <rect x="234" y="187" width="28" height="6" rx="3" />
        <rect x="474" y="127" width="28" height="6" rx="3" />
        <rect x="594" y="67" width="28" height="6" rx="3" />
        <rect x="594" y="187" width="28" height="6" rx="3" />
        <rect x="594" y="247" width="28" height="6" rx="3" />
      </g>
    </>
  ),
  // A website with its domain, certificate and hosting
  hosting: (
    <>
      <path d="M500 130H560V84H596M560 130V203H596" {...line} />
      <rect x="300" y="60" width="200" height="150" rx="10" {...panel} />
      <path d="M300 88H500" stroke="#02F5A1" strokeOpacity="0.4" />
      <g fill={accent}>
        <circle cx="316" cy="74" r="3.5" />
        <circle cx="328" cy="74" r="3.5" fillOpacity="0.6" />
        <circle cx="340" cy="74" r="3.5" fillOpacity="0.35" />
        <rect x="318" y="162" width="52" height="18" rx="5" />
      </g>
      <rect x="358" y="69" width="126" height="10" rx="5" fill="#1D3D44" />
      <g {...text}>
        <rect x="318" y="108" width="92" height="9" rx="4" />
        <rect x="318" y="126" width="70" height="6" rx="3" />
        <rect x="318" y="140" width="80" height="6" rx="3" />
        <rect x="424" y="106" width="60" height="76" rx="6" fillOpacity="0.25" />
      </g>
      <path d="M610 78v-8a12 12 0 0 1 24 0v8" stroke={accent} strokeWidth="2" />
      <rect x="596" y="78" width="52" height="38" rx="8" {...panel} />
      <circle cx="622" cy="97" r="4.5" fill={accent} />
      {[164, 192, 220].map((y) => (
        <g key={y}>
          <rect x="596" y={y} width="84" height="22" rx="6" {...panel} />
          <circle cx="609" cy={y + 11} r="3.5" fill={accent} />
          <rect x="622" y={y + 8} width="44" height="6" rx="3" {...text} />
        </g>
      ))}
    </>
  ),
  // An enquiry is sorted, a draft is written, a person checks it
  workflow: (
    <g transform="translate(144 30) scale(0.8)">
      <path d="M326 150H368M444 150H486M562 150H598" {...line} />
      <g stroke={accent} strokeWidth="1.5">
        <path d="M362 144l7 6-7 6M480 144l7 6-7 6M592 144l7 6-7 6" />
      </g>
      <rect x="256" y="126" width="70" height="48" rx="8" {...panel} />
      <path d="M262 134l29 21 29-21" stroke={accent} strokeWidth="1.5" />
      <rect x="376" y="116" width="68" height="68" rx="10" {...panel} />
      <path
        d="M392 150H406M406 150l12-14h10M406 150l12 14h10"
        stroke={accent}
        strokeWidth="1.5"
      />
      <circle cx="392" cy="150" r="3.5" fill={accent} />
      <circle cx="430" cy="136" r="3.5" fill={accent} />
      <circle cx="430" cy="164" r="3.5" fill={accent} />
      <rect x="494" y="106" width="68" height="88" rx="8" {...panel} />
      <g {...text}>
        <rect x="506" y="122" width="44" height="6" rx="3" />
        <rect x="506" y="136" width="36" height="6" rx="3" />
        <rect x="506" y="150" width="44" height="6" rx="3" />
        <rect x="506" y="164" width="28" height="6" rx="3" />
      </g>
      <circle cx="640" cy="150" r="34" {...panel} />
      <circle cx="640" cy="140" r="9" fill={accent} />
      <path d="M624 168a16 14 0 0 1 32 0z" fill={accent} />
      <circle cx="666" cy="122" r="12" fill={accent} />
      <path d="M660 122l4 5 8-9" stroke="#07191E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  ),
};

export default function HeroPattern({ drawing = "network" }: { drawing?: HeroDrawing }) {
  return (
    <svg
      aria-hidden="true"
      className={`hidden ${drawing === "network" ? "md:block" : "xl:block"} absolute inset-y-0 right-0 h-full w-3/5 opacity-80`}
      viewBox="0 0 720 320"
      preserveAspectRatio="xMaxYMid slice"
      fill="none"
    >
      <g stroke="#1D3D44" strokeWidth="1">
        {[70, 130, 190, 250].map((y) => (
          <path key={y} d={`M0 ${y}H720`} />
        ))}
        {[120, 240, 360, 480, 600].map((x) => (
          <path key={x} d={`M${x} 0V320`} />
        ))}
      </g>
      {drawings[drawing]}
    </svg>
  );
}
