/** Own line drawing for page heads, used instead of a stock photo. */
export default function HeroPattern() {
  const rows = [70, 130, 190, 250];
  return (
    <svg
      aria-hidden="true"
      className="absolute inset-y-0 right-0 h-full w-full sm:w-3/5 opacity-30 sm:opacity-80"
      viewBox="0 0 720 320"
      preserveAspectRatio="xMaxYMid slice"
      fill="none"
    >
      <g stroke="#1D3D44" strokeWidth="1">
        {rows.map((y) => (
          <path key={y} d={`M0 ${y}H720`} />
        ))}
        {[120, 240, 360, 480, 600].map((x) => (
          <path key={x} d={`M${x} 0V320`} />
        ))}
      </g>
      <g stroke="#02F5A1" strokeOpacity="0.55" strokeWidth="1.5">
        <path d="M240 190H360V130H480V70H600" />
        <path d="M240 190H360V250H600" />
        <path d="M480 130H600V190" />
      </g>
      <g fill="#122B32" stroke="#02F5A1" strokeOpacity="0.7" strokeWidth="1.5">
        <rect x="206" y="172" width="68" height="36" rx="8" />
        <rect x="446" y="112" width="68" height="36" rx="8" />
        <rect x="566" y="52" width="68" height="36" rx="8" />
        <rect x="566" y="172" width="68" height="36" rx="8" />
        <rect x="566" y="232" width="68" height="36" rx="8" />
      </g>
      <g fill="#3DF6B7">
        <circle cx="222" cy="190" r="4" />
        <circle cx="462" cy="130" r="4" />
        <circle cx="582" cy="70" r="4" />
        <circle cx="582" cy="190" r="4" />
        <circle cx="582" cy="250" r="4" />
      </g>
      <g fill="#87A6AA" fillOpacity="0.6">
        <rect x="234" y="187" width="28" height="6" rx="3" />
        <rect x="474" y="127" width="28" height="6" rx="3" />
        <rect x="594" y="67" width="28" height="6" rx="3" />
        <rect x="594" y="187" width="28" height="6" rx="3" />
        <rect x="594" y="247" width="28" height="6" rx="3" />
      </g>
    </svg>
  );
}
