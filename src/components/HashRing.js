import React from 'react';
import ProjectDiagram from './ProjectDiagram';

const steps = [
  { caption: 'A client sends a write to any node.', paths: ['M43 128H95'] },
  { caption: 'That node forwards it to the key’s owner.', paths: ['M95 128L183 40'] },
  { caption: 'The owner stores the value and replicates it.', paths: ['M183 40L245 66', 'M183 40L271 128'] },
];

function Server({ x, y, role = '' }) {
  return (
    <g transform={`translate(${x} ${y})`} className={role}>
      <circle r="12" fill="var(--panel)" stroke="currentColor" strokeWidth="1.5" />
      <path d="M-5 -3h10M-5 3h10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

export default function HashRing() {
  return (
    <ProjectDiagram name="hash ring" steps={steps}
      summary="A node on the hash ring forwards a write to the key’s owner, which sends copies to two neighbors.">
      <circle cx="183" cy="128" r="88" fill="none" stroke="var(--accent)" opacity=".55" />
      <g className="entry">
        <path d="M20 119h22v15H20zM31 134v5m-7 0h14" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <text x="31" y="158">Client</text>
        <Server x={95} y={128} role="entry" />
      </g>
      <Server x={121} y={66} />
      <Server x={245} y={190} />
      <Server x={183} y={216} />
      <Server x={121} y={190} />
      <Server x={183} y={40} role="owner" />
      <text className="owner" x="183" y="19">Owner</text>
      <Server x={245} y={66} role="replica" />
      <Server x={271} y={128} role="replica" />
      <text className="replica" x="299" y="70">Replica</text>
      <text className="replica" x="318" y="132">Replica</text>
      <text x="183" y="146">Hash ring</text>
    </ProjectDiagram>
  );
}
