import React from 'react';
import ProjectDiagram from './ProjectDiagram';

const icons = {
  phone: 'M-7 -13h14q2 0 2 2v22q0 2 -2 2H-7q-2 0 -2 -2v-22q0 -2 2 -2ZM-2 9h4',
  box: 'M0 -13l13 7v13L0 14l-13 -7V-6ZM-13 -6L0 1l13 -7M0 1v13M-7 -9l13 7v5',
  truck: 'M-12 7h-4V-9H4V7H-6M4 -5h6l6 7v5h-3M4 7h3M-6 7a3 3 0 1 1 -6 0a3 3 0 1 1 6 0M13 7a3 3 0 1 1 -6 0a3 3 0 1 1 6 0',
  room: 'M-13 -10h26V7H-4l-7 6V7h-2ZM-7 -4H7M-7 1h9',
  person: 'M5 -7a5 5 0 1 1 -10 0a5 5 0 1 1 10 0M-10 11a10 10 0 0 1 20 0Z',
  database: 'M-11 -7a11 4 0 1 0 22 0a11 4 0 1 0 -22 0v14a11 4 0 0 0 22 0V-7M-11 0a11 4 0 0 0 22 0',
};

function Node({ x, y, icon, label, tone }) {
  return (
    <g transform={`translate(${x} ${y})`} className={tone}>
      <circle r="23" stroke="currentColor" fill="var(--panel)" />
      <path d={icons[icon]} fill="none" stroke="currentColor" strokeWidth="1.65"
        strokeLinecap="round" strokeLinejoin="round" />
      <text y="43">{label}</text>
    </g>
  );
}

const units = [
  { id: 'A', x: 126 },
  { id: 'B', x: 180 },
  { id: 'C', x: 234 },
];

const pickup = [
  { caption: 'A student schedules a pickup.', paths: ['M72 57H157'] },
  { caption: 'The job appears for movers.', paths: ['M203 57H288'] },
  { caption: 'A mover accepts the job.', paths: ['M288 57H203'] },
  { caption: 'The student gets a confirmation.', paths: ['M157 57H72'] },
  ...units.map(({ id, x }, index) => ({
    caption: `Box ${index + 1} goes to unit ${id}.`,
    paths: [`M334 57Q352 130 234 130H${x}V165`],
    unit: id,
  })),
];

function Storage({ selected }) {
  return (
    <g transform="translate(0 150)">
      <rect x="92" width="176" height="64" rx="9" stroke="currentColor" fill="var(--panel)" />
      {units.map(({ id, x }) => (
        <g key={id} transform={`translate(${x} 32)`} className={selected === id ? 'owner' : ''}>
          <rect x="-18" y="-17" width="36" height="34" rx="3" stroke="currentColor"
            fill="currentColor" fillOpacity={selected === id ? .17 : .03} />
          <path d="M-12 -11H12M-12 -7H12" stroke="currentColor" opacity=".65" />
          <text y="10">{id}</text>
        </g>
      ))}
      <text x="180" y="83">Storage units</text>
    </g>
  );
}

export function DormDash() {
  return (
    <ProjectDiagram name="pickup request" steps={pickup}
      summary="A student schedules a pickup in DormDash. A mover accepts the job and delivers boxes to storage units.">
      {({ unit }) => (
        <>
          <Node x={49} y={57} tone="entry" icon="phone" label="Student" />
          <Node x={180} y={57} tone="owner" icon="box" label="DormDash" />
          <Node x={311} y={57} tone="replica" icon="truck" label="Mover" />
          <Storage selected={unit} />
        </>
      )}
    </ProjectDiagram>
  );
}

const chat = [
  { caption: 'A message arrives over WebSocket.', paths: ['M68 92H145'] },
  { caption: 'The room broadcasts it to members.', paths: ['M189 82L276 52', 'M189 102L276 142'] },
  { caption: 'MongoDB stores the chat history.', paths: ['M168 137V164'] },
];

export function Messaging() {
  return (
    <ProjectDiagram name="chat delivery" steps={chat}
      summary="The chat server broadcasts messages to room members over WebSockets and saves chat history in MongoDB.">
      <Node x={45} y={92} tone="entry" icon="person" label="Sender" />
      <Node x={168} y={92} tone="owner" icon="room" label="Chat room" />
      <Node x={298} y={44} tone="replica" icon="person" label="Member" />
      <Node x={298} y={152} tone="replica" icon="person" label="Member" />
      <Node x={168} y={187} tone="" icon="database" label="MongoDB" />
    </ProjectDiagram>
  );
}

const transfer = [
  { caption: 'A packet is lost in transit.', paths: ['M58 69L174 89'] },
  { caption: 'The sender retries the missing packet.', paths: ['M58 122L302 163'] },
  { caption: 'The receiver confirms delivery.', paths: ['M302 177L58 218'] },
];

export function FileTransfer() {
  return (
    <ProjectDiagram name="packet recovery" steps={transfer}
      summary="The sender retransmits a lost packet. The receiver acknowledges delivery.">
      <g className="entry">
        <text x="58" y="36">Sender</text>
        <path d="M58 48V226" stroke="currentColor" />
      </g>
      <g className="replica">
        <text x="302" y="36">Receiver</text>
        <path d="M302 48V226" stroke="currentColor" />
      </g>
      <path d="M176 84l10 10m0 -10l-10 10" stroke="#e69986" strokeWidth="2" />
      <text x="181" y="69" style={{ color: '#e69986' }}>Lost packet</text>
      <text x="180" y="130">Retry</text>
      <text x="180" y="185">Acknowledgment</text>
      <path d="M292 156l10 7-12 3M68 211l-10 7 12 3" fill="none" stroke="currentColor" />
    </ProjectDiagram>
  );
}

const search = [
  { caption: 'A player searches for a studio.', paths: ['M118 47Q86 47 86 103'] },
  { caption: 'SQL matches its ID to game series.', paths: ['M149 162H209', 'M149 162Q179 162 180 194H209'] },
  { caption: 'The page lists the matching series.', paths: ['M274 103Q274 47 242 47'] },
];

function Table({ x, title, rows, tone }) {
  return (
    <g transform={`translate(${x} 103)`} className={tone}>
      <rect width="130" height="109" rx="8" fill="var(--panel)" stroke="currentColor" />
      <text x="65" y="24">{title}</text>
      <path d="M0 37H130M0 73H130" stroke="currentColor" opacity=".35" />
      {rows.map((row, index) => <text key={row} x="65" y={60 + index * 34}>{row}</text>)}
    </g>
  );
}

export function Library() {
  return (
    <ProjectDiagram name="library query" steps={search}
      summary="A PHP search uses a studio ID to find all its game series in Oracle SQL.">
      <g className="owner">
        <rect x="118" y="27" width="124" height="40" rx="20" stroke="currentColor" fill="var(--panel)" />
        <circle cx="141" cy="45" r="6" fill="none" stroke="currentColor" strokeWidth="1.7" />
        <path d="M145 50l5 5" stroke="currentColor" strokeWidth="1.7" />
        <text x="190" y="51">Search</text>
      </g>
      <Table x={19} title="Studio" rows={['ID 07', 'Northstar']} tone="entry" />
      <Table x={209} title="Game series" rows={['07 · Orbit', '07 · Drift']} tone="replica" />
    </ProjectDiagram>
  );
}
