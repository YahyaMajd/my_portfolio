import React from 'react';
import ProjectDiagram from './ProjectDiagram';

const addition = [
  { caption: 'Decode ADD and select two registers.', paths: ['M143 53L67 100', 'M217 53L293 100'] },
  { caption: 'The arithmetic unit adds 5 and 7.', paths: ['M96 120H144', 'M264 120H216'] },
  { caption: 'Write 12 back to register x3.', paths: ['M180 149V188'] },
];

function Register({ x, y, label, tone }) {
  return (
    <g className={tone} transform={`translate(${x} ${y})`}>
      <rect x="-36" y="-20" width="72" height="40" rx="6" stroke="currentColor" fill="var(--panel)" />
      <text y="5" fontSize="14">{label}</text>
    </g>
  );
}

export function RiscV() {
  return (
    <ProjectDiagram name="processor diagram" steps={addition}
      summary="The RISC-V CPU reads 5 from x1 and 7 from x2, adds them and writes 12 to x3.">
      <rect x="110" y="17" width="140" height="36" rx="6" stroke="currentColor" fill="var(--panel)" />
      <text x="180" y="39" fontFamily="monospace" fontSize="14">ADD x3, x1, x2</text>
      <Register x={60} y={120} label="x1 = 5" tone="entry" />
      <Register x={300} y={120} label="x2 = 7" tone="entry" />
      <g className="owner">
        <path d="M144 93H168L180 105L192 93H216V127L195 149H165L144 127Z"
          stroke="currentColor" fill="var(--panel)" />
        <text x="180" y="129" fontSize="22">+</text>
      </g>
      <Register x={180} y={208} label="x3 = 12" tone="replica" />
    </ProjectDiagram>
  );
}

const roundTrip = [
  { caption: 'The cores share the input.', paths: ['M76 115L142 63', 'M76 131L142 183'] },
  { caption: 'Each core encrypts its part.', paths: ['M218 63L284 115', 'M218 183L284 131'] },
  { caption: 'Encrypted data returns to the cores.', paths: ['M284 115L218 63', 'M284 131L218 183'] },
  { caption: 'Decryption restores the original data.', paths: ['M142 63L76 115', 'M142 183L76 131'] },
];

function Core({ y, label }) {
  return (
    <g transform={`translate(180 ${y})`} className="owner">
      <rect x="-38" y="-20" width="76" height="40" rx="6" stroke="currentColor" fill="var(--panel)" />
      {[-20, -10, 0, 10, 20].map(x => (
        <path key={x} d={`M${x} -26v6M${x} 20v6`} stroke="currentColor" />
      ))}
      <text y="5" fontSize="14">{label}</text>
    </g>
  );
}

export function EncryptionLoop() {
  return (
    <ProjectDiagram name="encryption loop" steps={roundTrip}
      summary="Multiple cores encrypt data in parallel, then decrypt the ciphertext to recover the original input.">
      <Core y={55} label="Core A" />
      <Core y={191} label="Core B" />
      <NodePair />
    </ProjectDiagram>
  );
}

function NodePair() {
  return (
    <>
      <g className="entry" transform="translate(53 123)">
        <circle r="24" stroke="currentColor" fill="var(--panel)" />
        <path d="M-10 -7H10M-10 0H10M-10 7H3" stroke="currentColor" strokeWidth="2" />
        <text y="44">Plaintext</text>
      </g>
      <g className="replica" transform="translate(307 123)">
        <circle r="24" stroke="currentColor" fill="var(--panel)" />
        <rect x="-10" y="-3" width="20" height="15" rx="3" stroke="currentColor" fill="none" />
        <path d="M-6 -3V-7a6 6 0 0 1 12 0V-3M0 2V7" stroke="currentColor" fill="none" strokeWidth="2" />
        <text y="44">Ciphertext</text>
      </g>
    </>
  );
}
