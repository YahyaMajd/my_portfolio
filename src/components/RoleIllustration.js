import React from 'react';

const chart = 'M4 49 17 40 25 44 38 26 47 31 55 19 66 38 74 31 82 34 99 13 107 20 124 9';
const route = 'M3 16H34L50 32H78L94 48H125';
const trace = 'M4 51H32L51 32H77L96 13H124';

const illustrations = {
  bloomberg: (
    <>
      {[12, 23, 19, 33, 27, 18, 13, 24, 36, 29, 43].map((height, i) => (
        <path key={i} d={`M${9 + i * 11} 58v-${height}`} strokeWidth="6" opacity=".18" />
      ))}
      <path d={chart} />
      <path className="signal" d={chart} pathLength="100" />
    </>
  ),
  resses: (
    <>
      <path d="M24 10H13V54H24M104 10H115V54H104" />
      <path d="M29 14h15m6 0h22M39 23h19m6 0h31M47 32h10m6 0h17M39 41h27m6 0h20M29 50h13m6 0h16"
        strokeWidth="3" opacity=".7" />
      <path className="scanner" d="M25 6V58" />
    </>
  ),
  broadcom: (
    <>
      <path d="M3 48H34L50 32H78L94 16H125M3 32H125" opacity=".5" />
      <rect x="51" y="13" width="26" height="38" rx="5" />
      <path d="M60 21V43M68 21V43" opacity=".65" />
      <path d={route} />
      <path className="signal" d={route} pathLength="100" />
    </>
  ),
  terraforma: (
    <>
      {[0, 7, 14].map(offset => (
        <path key={offset} transform={`translate(0 ${offset})`}
          d="M5 42Q25 34 45 40T85 40T123 42" opacity={1 - offset / 22} />
      ))}
      <path d="M64 43V27Q45 29 41 10Q60 9 64 27M64 33Q65 12 88 10Q84 29 64 33" />
      <path className="signal" pathLength="100" d="M64 43V33Q65 12 88 10Q84 29 64 33" />
    </>
  ),
  dell: (
    <>
      <rect x="42" y="10" width="44" height="44" rx="6" />
      <rect x="52" y="20" width="24" height="24" rx="2" />
      <path d="M4 13H25L36 24H42M4 32H42M86 32H124M86 40H92L103 51H124M55 4V10M64 4V10M73 4V10M55 54V60M64 54V60M73 54V60" />
      <path d={trace} opacity=".5" />
      <path className="signal" pathLength="100" d={trace} />
    </>
  ),
};

export default function RoleIllustration({ id }) {
  return (
    <svg className="role-illustration" viewBox="0 0 128 64" aria-hidden="true"
      stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
      {illustrations[id]}
    </svg>
  );
}
