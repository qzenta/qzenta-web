/** Own line drawings for page heads, used instead of stock photos. */

export type HeroDrawing =
  | "network"
  | "hosting"
  | "workflow"
  | "message"
  | "guides"
  | "branches"
  | "approval"
  | "ledger"
  | "projects"
  | "roadmap"
  | "shield";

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
  // A message goes out and an answer comes back
  message: (
    <>
      <path d="M400 120H500M560 200H440" {...line} strokeDasharray="6 6" />
      <path d="M494 113l8 7-8 7M446 193l-8 7 8 7" stroke={accent} strokeWidth="1.5" />
      <rect x="270" y="76" width="130" height="88" rx="10" {...panel} />
      <path d="M280 88l55 38 55-38" stroke={accent} strokeWidth="1.5" />
      <path d="M516 82h140a10 10 0 0 1 10 10v66a10 10 0 0 1-10 10h-98l-22 18v-18h-20a10 10 0 0 1-10-10V92a10 10 0 0 1 10-10z" {...panel} />
      <g {...text}>
        <rect x="526" y="104" width="112" height="8" rx="4" />
        <rect x="526" y="122" width="84" height="8" rx="4" />
      </g>
      <rect x="526" y="140" width="46" height="12" rx="5" fill={accent} />
      <rect x="326" y="180" width="110" height="60" rx="10" {...panel} />
      <circle cx="350" cy="210" r="9" fill={accent} />
      <g {...text}>
        <rect x="368" y="200" width="50" height="6" rx="3" />
        <rect x="368" y="214" width="36" height="6" rx="3" />
      </g>
    </>
  ),
  // Guides to read, one of them open
  guides: (
    <>
      <rect x="292" y="84" width="112" height="146" rx="8" {...panel} transform="rotate(-7 348 157)" />
      <rect x="566" y="84" width="112" height="146" rx="8" {...panel} transform="rotate(7 622 157)" />
      <rect x="412" y="56" width="146" height="190" rx="10" {...panel} />
      <rect x="430" y="76" width="110" height="46" rx="6" fill="#1D3D44" />
      <path d="M440 112l20-18 16 12 20-22 34 28" stroke={accent} strokeWidth="2" strokeLinejoin="round" />
      <g {...text}>
        <rect x="430" y="136" width="92" height="9" rx="4" />
        <rect x="430" y="156" width="110" height="6" rx="3" />
        <rect x="430" y="170" width="104" height="6" rx="3" />
        <rect x="430" y="184" width="110" height="6" rx="3" />
        <rect x="430" y="198" width="70" height="6" rx="3" />
        <rect x="312" y="116" width="68" height="7" rx="3" transform="rotate(-7 348 157)" />
        <rect x="312" y="132" width="52" height="6" rx="3" transform="rotate(-7 348 157)" />
        <rect x="588" y="116" width="68" height="7" rx="3" transform="rotate(7 622 157)" />
        <rect x="588" y="132" width="52" height="6" rx="3" transform="rotate(7 622 157)" />
      </g>
      <rect x="430" y="216" width="44" height="14" rx="5" fill={accent} />
    </>
  ),
  // Code that many people work on, in branches that join again
  branches: (
    <>
      <path d="M270 190H690" {...line} />
      <path d="M310 190c34 0 26-94 62-94h140c36 0 28 94 62 94" {...line} />
      <path d="M420 190c22 0 18 50 42 50h100c26 0 24-50 46-50" {...line} />
      <g {...panel}>
        {[
          [310, 190],
          [420, 190],
          [574, 190],
          [608, 190],
          [664, 190],
          [404, 96],
          [492, 240],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="11" />
        ))}
        <rect x="448" y="68" width="56" height="56" rx="12" />
      </g>
      <g fill={accent}>
        {[
          [310, 190],
          [420, 190],
          [574, 190],
          [608, 190],
          [664, 190],
          [404, 96],
          [492, 240],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="4.5" />
        ))}
      </g>
      <path d="M463 97l9 9 17-20" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  // Tests are ticked off first, approval is a step of its own
  approval: (
    <>
      <path d="M470 152H528" {...line} />
      <path d="M521 145l8 7-8 7" stroke={accent} strokeWidth="1.5" />
      <rect x="290" y="54" width="180" height="196" rx="10" {...panel} />
      {[84, 122, 160, 198].map((y, i) => (
        <g key={y}>
          <rect x="310" y={y} width="22" height="22" rx="6" fill="#1D3D44" />
          <path d={`M315 ${y + 11}l5 6 9-11`} stroke={accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="346" y={y + 7} width={[96, 78, 102, 66][i]} height="8" rx="4" {...text} />
        </g>
      ))}
      <circle cx="600" cy="152" r="62" {...panel} />
      <circle cx="600" cy="152" r="48" stroke={accent} strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="4 6" />
      <circle cx="600" cy="136" r="12" fill={accent} />
      <path d="M578 178a22 20 0 0 1 44 0z" fill={accent} />
      <circle cx="640" cy="112" r="16" fill={accent} />
      <path d="M632 112l6 7 11-12" stroke="#07191E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  // The books and a payslip, from one set of records
  ledger: (
    <>
      <path d="M494 152H540" {...line} />
      <circle cx="517" cy="152" r="4.5" fill={accent} />
      <rect x="270" y="56" width="224" height="192" rx="10" {...panel} />
      <path d="M270 90H494M400 90V248M448 90V248" stroke="#02F5A1" strokeOpacity="0.35" />
      <rect x="288" y="69" width="70" height="9" rx="4" fill={accent} />
      {[106, 130, 154, 178, 202, 226].map((y, i) => (
        <g key={y} {...text}>
          <rect x="288" y={y} width={[84, 70, 92, 60, 80, 74][i]} height="7" rx="3" />
          {i % 2 === 0 ? <rect x="410" y={y} width="28" height="7" rx="3" /> : <rect x="458" y={y} width="26" height="7" rx="3" />}
        </g>
      ))}
      <rect x="540" y="78" width="136" height="148" rx="10" {...panel} />
      <circle cx="566" cy="104" r="11" fill="#1D3D44" />
      <circle cx="566" cy="101" r="4" fill={accent} />
      <path d="M559 111a7 6 0 0 1 14 0z" fill={accent} />
      <g {...text}>
        <rect x="586" y="97" width="70" height="7" rx="3" />
        <rect x="586" y="109" width="46" height="6" rx="3" />
        <rect x="556" y="134" width="58" height="6" rx="3" />
        <rect x="636" y="134" width="24" height="6" rx="3" />
        <rect x="556" y="150" width="48" height="6" rx="3" />
        <rect x="636" y="150" width="24" height="6" rx="3" />
        <rect x="556" y="166" width="54" height="6" rx="3" />
        <rect x="636" y="166" width="24" height="6" rx="3" />
      </g>
      <path d="M556 184H660" stroke="#02F5A1" strokeOpacity="0.4" />
      <rect x="556" y="196" width="104" height="14" rx="5" fill={accent} />
    </>
  ),
  // A website, and software built in layers
  projects: (
    <>
      <rect x="270" y="66" width="200" height="150" rx="10" {...panel} />
      <path d="M270 94H470" stroke="#02F5A1" strokeOpacity="0.4" />
      <g fill={accent}>
        <circle cx="286" cy="80" r="3.5" />
        <circle cx="298" cy="80" r="3.5" fillOpacity="0.6" />
        <circle cx="310" cy="80" r="3.5" fillOpacity="0.35" />
        <rect x="288" y="164" width="52" height="18" rx="5" />
      </g>
      <g {...text}>
        <rect x="288" y="112" width="92" height="9" rx="4" />
        <rect x="288" y="130" width="72" height="6" rx="3" />
        <rect x="288" y="144" width="82" height="6" rx="3" />
        <rect x="394" y="110" width="60" height="78" rx="6" fillOpacity="0.25" />
      </g>
      <path d="M598 72l84 38-84 38-84-38z" {...panel} />
      <path d="M514 146l84 38 84-38M514 182l84 38 84-38" stroke={accent} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M582 110l12 11 22-23" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  // Two products under way, one only planned
  roadmap: (
    <>
      <path d="M282 212C340 212 330 142 390 142H470" {...line} strokeWidth="2.5" />
      <path d="M470 142C540 142 520 84 590 84H670" {...line} strokeWidth="2.5" strokeDasharray="7 8" />
      <rect x="290" y="70" width="150" height="46" rx="10" {...panel} />
      <rect x="414" y="178" width="150" height="46" rx="10" {...panel} />
      <rect x="560" y="116" width="120" height="46" rx="10" fill="none" stroke="#87A6AA" strokeOpacity="0.7" strokeDasharray="5 5" />
      <path d="M365 116V142M489 178V142M620 116V84" stroke="#02F5A1" strokeOpacity="0.4" />
      <g fill={accent}>
        <circle cx="365" cy="143" r="8" />
        <circle cx="489" cy="142" r="8" />
        <rect x="306" y="86" width="14" height="14" rx="4" />
        <rect x="430" y="194" width="14" height="14" rx="4" />
      </g>
      <circle cx="620" cy="84" r="7" fill="#122B32" stroke={accent} strokeWidth="2" />
      <g {...text}>
        <rect x="330" y="89" width="90" height="8" rx="4" />
        <rect x="454" y="197" width="90" height="8" rx="4" />
        <rect x="578" y="135" width="82" height="8" rx="4" />
      </g>
    </>
  ),
  // Personal details kept behind a shield
  shield: (
    <>
      <path d="M420 152H506" {...line} strokeDasharray="6 6" />
      <rect x="280" y="80" width="140" height="144" rx="10" {...panel} />
      <circle cx="306" cy="110" r="12" fill="#1D3D44" />
      <circle cx="306" cy="106" r="4.5" fill={accent} />
      <path d="M298 117a8 7 0 0 1 16 0z" fill={accent} />
      <g {...text}>
        <rect x="328" y="102" width="70" height="7" rx="3" />
        <rect x="328" y="115" width="48" height="6" rx="3" />
        <rect x="298" y="144" width="104" height="7" rx="3" />
        <rect x="298" y="162" width="88" height="7" rx="3" />
        <rect x="298" y="180" width="98" height="7" rx="3" />
        <rect x="298" y="198" width="60" height="7" rx="3" />
      </g>
      <path d="M592 52l74 26v62c0 52-32 84-74 104-42-20-74-52-74-104V78z" {...panel} />
      <path d="M592 72l55 20v48c0 40-23 64-55 80-32-16-55-40-55-80V92z" stroke={accent} strokeOpacity="0.4" strokeWidth="1.5" />
      <path d="M566 146l19 20 36-42" stroke={accent} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
};

/** Large screens: behind the heading, on the right. */
export default function HeroPattern({ drawing = "network" }: { drawing?: HeroDrawing }) {
  return (
    <svg
      aria-hidden="true"
      className="hidden xl:block absolute inset-y-0 right-0 h-full w-3/5 opacity-80"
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

/** The drawings that do not fill the usual crop */
const inlineBox: Partial<Record<HeroDrawing, string>> = {
  network: "196 36 450 250",
  workflow: "340 86 356 126",
};

/** Phones and tablets: the same drawing under the heading, cropped to the part that is drawn on. */
export function HeroPatternInline({ drawing = "network" }: { drawing?: HeroDrawing }) {
  return (
    <svg
      aria-hidden="true"
      className="xl:hidden mt-6 w-full max-w-sm md:max-w-md"
      viewBox={inlineBox[drawing] ?? "256 40 440 226"}
      fill="none"
    >
      {drawings[drawing]}
    </svg>
  );
}

/** The books and a payslip, as a picture for a card. */
export function LedgerDrawing() {
  return (
    <svg aria-hidden="true" className="absolute inset-0 h-full w-full p-4" viewBox="256 44 434 216" fill="none">
      {drawings.ledger}
    </svg>
  );
}
