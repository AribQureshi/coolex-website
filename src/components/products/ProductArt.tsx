import type { ProductKind } from "@/content/catalog";

/**
 * Studio-style product renders drawn in SVG: consistent lighting and scale,
 * crisp at any size and weightless compared with photos.
 * Swap for real product photography any time via the Products content file.
 */
export function ProductArt({ kind, className = "" }: { kind: ProductKind; className?: string }) {
  const id = `pa-${kind}`;
  return (
    <svg viewBox="0 0 480 360" className={className} role="img" aria-label={`${labels[kind]} illustration`}>
      <defs>
        <linearGradient id={`${id}-body`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e3e9f1" />
        </linearGradient>
        <linearGradient id={`${id}-side`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#d7dfea" />
          <stop offset="1" stopColor="#c3cedc" />
        </linearGradient>
        <linearGradient id={`${id}-dark`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a3b55" />
          <stop offset="1" stopColor="#0f1c31" />
        </linearGradient>
        <linearGradient id={`${id}-glow`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#36d1e8" stopOpacity=".55" />
          <stop offset="1" stopColor="#36d1e8" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${id}-shadow`} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#0b1f3f" stopOpacity=".28" />
          <stop offset="1" stopColor="#0b1f3f" stopOpacity="0" />
        </radialGradient>
        <pattern id={`${id}-mesh`} width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="3.5" cy="3.5" r="1.5" fill="#97a6ba" />
        </pattern>
      </defs>
      {art[kind](id)}
    </svg>
  );
}

const labels: Record<ProductKind, string> = {
  vrv: "VRV outdoor unit", ahu: "Air handling unit",
  split: "Split air conditioner", window: "Window air conditioner", cassette: "Ceiling cassette air conditioner",
  tower: "Tower air conditioner", ductable: "Ductable air conditioner", commercial: "Commercial VRF outdoor unit",
};

const art: Record<ProductKind, (id: string) => React.ReactNode> = {
  vrv: (id) => (
    <g>
      <ellipse cx="240" cy="332" rx="120" ry="11" fill={`url(#${id}-shadow)`} />
      <path d="M318 46l26 12v266l-26 8z" fill={`url(#${id}-side)`} />
      <rect x="162" y="46" width="156" height="282" rx="10" fill={`url(#${id}-body)`} stroke="#cfd8e4" />
      {/* top fan */}
      <path d="M162 70c0-14 10-24 24-24h108c14 0 24 10 24 24v6H162z" fill="#eef2f7" />
      <ellipse cx="240" cy="62" rx="60" ry="12" fill={`url(#${id}-dark)`} />
      <ellipse cx="240" cy="62" rx="60" ry="12" fill="none" stroke="#c6d0dd" strokeWidth="4" />
      {[20, 34, 48].map((r) => <ellipse key={r} cx="240" cy="62" rx={r} ry={r / 5} fill="none" stroke="#4b5d78" strokeWidth="1.2" />)}
      {/* coil grille */}
      <rect x="180" y="96" width="120" height="150" rx="6" fill={`url(#${id}-mesh)`} opacity=".5" />
      <rect x="180" y="96" width="120" height="150" rx="6" fill="none" stroke="#c6d0dd" />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M186 ${108 + i * 15}h108`} stroke="#b7c3d3" strokeWidth="2" />)}
      <rect x="180" y="262" width="120" height="48" rx="6" fill="#e9eef4" />
      <rect x="194" y="276" width="40" height="8" rx="4" fill="#47c7f3" opacity=".8" />
      <path d="M178 328v10M302 328v10" stroke="#9aa8bb" strokeWidth="9" />
    </g>
  ),
  ahu: (id) => (
    <g>
      <ellipse cx="240" cy="300" rx="215" ry="12" fill={`url(#${id}-shadow)`} />
      <path d="M430 104l22-14v184l-22 16z" fill={`url(#${id}-side)`} />
      <path d="M40 104l22-14h390l-22 14z" fill="#f4f7fa" stroke="#cfd8e4" />
      <rect x="40" y="104" width="390" height="186" rx="8" fill={`url(#${id}-body)`} stroke="#cfd8e4" />
      {/* modules */}
      {[40, 130, 220, 330].map((x, i) => (
        <rect key={x} x={x} y="104" width={[90, 90, 110, 100][i]} height="186" fill="none" stroke="#c3cedc" strokeWidth="2" />
      ))}
      {/* filter louvres */}
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M54 ${126 + i * 19}h62`} stroke="#b0bdce" strokeWidth="4" strokeLinecap="round" />)}
      {/* coil */}
      <rect x="144" y="122" width="62" height="150" rx="4" fill={`url(#${id}-mesh)`} opacity=".6" />
      <path d="M150 140h50M150 170h50M150 200h50M150 230h50" stroke="#b07a4f" strokeWidth="3" opacity=".7" />
      {/* fan */}
      <circle cx="275" cy="197" r="52" fill={`url(#${id}-dark)`} />
      <circle cx="275" cy="197" r="52" fill="none" stroke="#c6d0dd" strokeWidth="5" />
      {[14, 26, 38].map((r) => <circle key={r} cx="275" cy="197" r={r} fill="none" stroke="#4b5d78" strokeWidth="1.3" />)}
      <circle cx="275" cy="197" r="8" fill="#1b2a42" stroke="#5c6f8c" strokeWidth="2" />
      {/* access door + gauge */}
      <rect x="344" y="122" width="72" height="150" rx="5" fill="#eef2f7" stroke="#d2dbe6" />
      <circle cx="380" cy="160" r="10" fill="#fff" stroke="#c2ccda" strokeWidth="2" />
      <path d="M380 160l5-5" stroke="#55667e" strokeWidth="2" strokeLinecap="round" />
      <rect x="402" y="190" width="6" height="26" rx="3" fill="#9aa8bb" />
      <rect x="356" y="236" width="20" height="8" rx="4" fill="#47c7f3" opacity=".8" />
      <path d="M60 290v12M410 290v12" stroke="#9aa8bb" strokeWidth="10" />
    </g>
  ),
  split: (id) => (
    <g>
      <ellipse cx="240" cy="262" rx="190" ry="14" fill={`url(#${id}-shadow)`} />
      {/* cold air */}
      <path d="M90 214h300l-34 70H124z" fill={`url(#${id}-glow)`} opacity=".7" />
      <rect x="52" y="104" width="376" height="120" rx="30" fill={`url(#${id}-body)`} stroke="#cfd8e4" />
      <rect x="52" y="104" width="376" height="20" rx="10" fill="#fff" opacity=".8" />
      <path d="M80 196h320" stroke="#c2ccda" strokeWidth="2" />
      <rect x="78" y="200" width="324" height="14" rx="7" fill="#d5deea" />
      <path d="M92 207h296" stroke="#aebbcc" strokeWidth="1.5" strokeDasharray="2 6" />
      <rect x="356" y="140" width="40" height="22" rx="5" fill="#0f1c31" />
      <text x="376" y="156" textAnchor="middle" fontSize="13" fontWeight="700" fill="#36d1e8" fontFamily="system-ui">22°</text>
      <circle cx="84" cy="150" r="3" fill="#36d1e8" />
    </g>
  ),
  window: (id) => (
    <g>
      <ellipse cx="240" cy="300" rx="150" ry="12" fill={`url(#${id}-shadow)`} />
      <path d="M352 86l40 22v170l-40 16z" fill={`url(#${id}-side)`} />
      <rect x="96" y="86" width="256" height="208" rx="16" fill={`url(#${id}-body)`} stroke="#cfd8e4" />
      <rect x="116" y="106" width="160" height="168" rx="8" fill="#eef2f7" stroke="#d2dbe6" />
      {Array.from({ length: 11 }).map((_, i) => (
        <path key={i} d={`M124 ${120 + i * 14}h144`} stroke="#b7c3d3" strokeWidth="3" strokeLinecap="round" />
      ))}
      <rect x="292" y="106" width="44" height="168" rx="8" fill="#f2f5f9" stroke="#d2dbe6" />
      <circle cx="314" cy="134" r="11" fill="#fff" stroke="#c2ccda" strokeWidth="2" />
      <path d="M314 126v8" stroke="#55667e" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="314" cy="170" r="11" fill="#fff" stroke="#c2ccda" strokeWidth="2" />
      <path d="M308 166l6 4" stroke="#55667e" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="300" y="200" width="28" height="16" rx="3" fill="#0f1c31" />
      <circle cx="314" cy="208" r="2.5" fill="#36d1e8" />
    </g>
  ),
  cassette: (id) => (
    <g>
      {/* ceiling plane */}
      <path d="M20 132l220-74 220 74-220 74z" fill="#eef2f7" />
      <path d="M240 206v8L20 140v-8zM240 206v8l220-74v-8z" fill="#dde4ed" />
      <path d="M72 140l168-56 168 56-168 56z" fill={`url(#${id}-body)`} stroke="#c8d2df" />
      {/* four slots */}
      <path d="M118 140l122-41M240 99l122 41M362 140l-122 41M240 181l-122-41" stroke="#b3c0d0" strokeWidth="9" strokeLinecap="round" opacity=".9" />
      <path d="M150 140l90-30 90 30-90 30z" fill="#f3f6fa" stroke="#cfd8e4" />
      <path d="M150 140l90-30 90 30-90 30z" fill={`url(#${id}-mesh)`} opacity=".5" />
      {/* air throw */}
      <path d="M92 168c-20 30-30 70-26 120M388 168c20 30 30 70 26 120M170 200c-6 30-6 60 0 100M310 200c6 30 6 60 0 100" stroke="#36d1e8" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity=".45" strokeDasharray="4 10" />
    </g>
  ),
  tower: (id) => (
    <g>
      <ellipse cx="240" cy="330" rx="90" ry="10" fill={`url(#${id}-shadow)`} />
      <path d="M300 30l18 10v282l-18 6z" fill={`url(#${id}-side)`} />
      <rect x="180" y="30" width="120" height="298" rx="26" fill={`url(#${id}-body)`} stroke="#cfd8e4" />
      <rect x="200" y="56" width="80" height="150" rx="14" fill="#eef2f7" stroke="#d2dbe6" />
      {Array.from({ length: 9 }).map((_, i) => (
        <path key={i} d={`M210 ${70 + i * 15}h60`} stroke="#b0bdce" strokeWidth="3.5" strokeLinecap="round" />
      ))}
      <rect x="214" y="222" width="52" height="26" rx="6" fill="#0f1c31" />
      <text x="240" y="240" textAnchor="middle" fontSize="13" fontWeight="700" fill="#36d1e8" fontFamily="system-ui">24°</text>
      <rect x="196" y="268" width="88" height="44" rx="12" fill="#e9eef4" />
      <path d="M206 280h68M206 290h68M206 300h68" stroke="#c6d0dd" strokeWidth="2" />
      <path d="M300 100c40 6 80 6 140 0M300 130c40 8 80 8 140 4" stroke="#36d1e8" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity=".45" strokeDasharray="4 10" />
    </g>
  ),
  ductable: (id) => (
    <g>
      <ellipse cx="240" cy="268" rx="190" ry="12" fill={`url(#${id}-shadow)`} />
      {/* ducts */}
      <path d="M392 150h60v60h-60z" fill="#d7dfea" stroke="#c0cbd9" />
      <path d="M452 150l14-8v60l-14 8z" fill="#c3cedc" />
      <path d="M28 160h60v44H28z" fill="#d7dfea" stroke="#c0cbd9" />
      {/* box */}
      <path d="M392 132l26-14v118l-26 14z" fill={`url(#${id}-side)`} />
      <path d="M88 132l26-14h304l-26 14z" fill="#f4f7fa" stroke="#cfd8e4" />
      <rect x="88" y="132" width="304" height="118" rx="8" fill={`url(#${id}-body)`} stroke="#cfd8e4" />
      <rect x="110" y="152" width="170" height="78" rx="6" fill={`url(#${id}-mesh)`} opacity=".55" />
      <rect x="110" y="152" width="170" height="78" rx="6" fill="none" stroke="#c6d0dd" />
      <rect x="300" y="152" width="70" height="78" rx="6" fill="#eef2f7" stroke="#d2dbe6" />
      <circle cx="318" cy="172" r="4" fill="#36d1e8" />
      {/* refrigerant pipes */}
      <path d="M340 250v40M356 250v40" stroke="#b07a4f" strokeWidth="6" strokeLinecap="round" />
      <path d="M340 250v40M356 250v40" stroke="#e8f0f8" strokeWidth="10" strokeLinecap="round" opacity=".35" />
    </g>
  ),
  commercial: (id) => (
    <g>
      <ellipse cx="240" cy="312" rx="200" ry="12" fill={`url(#${id}-shadow)`} />
      <path d="M424 54l18 10v236l-18 8z" fill={`url(#${id}-side)`} />
      <rect x="56" y="54" width="368" height="254" rx="14" fill={`url(#${id}-body)`} stroke="#cfd8e4" />
      <rect x="56" y="54" width="368" height="24" rx="12" fill="#f9fbfd" />
      {[150, 330].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="160" r="72" fill={`url(#${id}-dark)`} />
          <circle cx={cx} cy="160" r="72" fill="none" stroke="#c6d0dd" strokeWidth="6" />
          {[0, 1, 2, 3, 4, 5].map((r) => (
            <circle key={r} cx={cx} cy="160" r={18 + r * 10} fill="none" stroke="#4b5d78" strokeWidth="1.4" />
          ))}
          <path d={`M${cx - 70} 160h140M${cx} 90v140`} stroke="#4b5d78" strokeWidth="1.4" />
          <circle cx={cx} cy="160" r="12" fill="#1b2a42" stroke="#5c6f8c" strokeWidth="2" />
        </g>
      ))}
      <rect x="76" y="250" width="328" height="40" rx="6" fill={`url(#${id}-mesh)`} opacity=".45" />
      <rect x="76" y="250" width="328" height="40" rx="6" fill="none" stroke="#cdd6e2" />
      <path d="M72 308v14M408 308v14" stroke="#9aa8bb" strokeWidth="10" />
    </g>
  ),
};
