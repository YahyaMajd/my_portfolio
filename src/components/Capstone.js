import React, { useRef, useState } from 'react';
import './Capstone.css';

const center = { x: 154, y: 55 };
const radius = 39;
const brainPort = { x: center.x, y: center.y + radius };
const proxy = { x: center.x, y: 141 };
const user = { name: 'User', x: 48, y: proxy.y };
const database = { name: 'Database', x: 245, y: 74 };
const preprocess = { name: 'Preprocess', x: 245, y: proxy.y };
const train = { name: 'Train model', x: 245, y: 208 };

const raw = '#8bc6ef';
const prepared = '#90d8b1';
const transfers = [
  { node: user, incoming: true, color: raw, label: 'User sends a question and raw data' },
  { node: database, color: 'var(--accent-strong)', label: 'Querying the database via MCP' },
  { node: database, incoming: true, color: 'var(--accent-strong)', label: 'Receiving project context' },
  { node: preprocess, color: raw, label: 'Sending raw data for preprocessing' },
  { node: preprocess, incoming: true, color: prepared, label: 'Receiving prepared data' },
  { node: train, color: prepared, label: 'Training a model on prepared data' },
  { node: train, incoming: true, color: '#c7aaff', label: 'Receiving model results' },
  { node: user, color: 'var(--text)', label: 'Returning a written answer to the user' },
];

function NodeMarker({ node }) {
  if (node === user) {
    return (
      <g transform={`translate(${node.x - 16} ${node.y})`} fill="none" stroke="currentColor" strokeWidth="2">
        <circle cy="-7" r="6" />
        <path d="M-11 12v-2a11 10 0 0 1 22 0v2Z" />
      </g>
    );
  }
  if (node === database) {
    return (
      <g transform={`translate(${node.x + 11} ${node.y})`} fill="none" stroke="currentColor" strokeWidth="1.6">
        <ellipse cy="-6" rx="10" ry="4" />
        <path d="M-10 -6v12a10 4 0 0 0 20 0V-6 M-10 0a10 4 0 0 0 20 0" />
      </g>
    );
  }
  return <circle cx={node.x + 11} cy={node.y} r="5" />;
}

function route(from, to) {
  return `M${from.x} ${from.y} L${proxy.x} ${proxy.y} L${to.x} ${to.y}`;
}

function Transfer() {
  const [step, setStep] = useState(0);
  const { node, incoming, color, label } = transfers[step];
  const path = incoming ? route(node, brainPort) : route(brainPort, node);

  return (
    <g className="transfer" style={{ color }}>
      <path className="active-route" d={path} />
      <NodeMarker node={node} />
      <path data-testid="packet" className="packet" pathLength="100" d={path}
        onAnimationIteration={() => setStep(current => (current + 1) % transfers.length)} />
      <text x="180" y="254">{label}</text>
    </g>
  );
}

function Brain() {
  return (
    <g className="brain" transform={`translate(${center.x} ${center.y})`}>
      {[1, -1].map(side => (
        <g key={side} transform={`scale(${side} 1)`}>
          <path d="M0 -19 C0 -29 -15 -30 -17 -19
            Q-27 -17 -25 -6 C-33 -1 -31 11 -24 14
            C-24 22 -17 25 -12 23 C-6 29 0 25 0 19 Z" />
          <path d="M-17 -19 Q-18 -12 -12 -11 M-25 -6 Q-20 -9 -16 -5
            M-24 14 Q-23 8 -17 8 M-12 23 Q-15 16 -9 14
            M0 -13 Q-6 -12 -6 -6 M0 10 Q-5 10 -6 5" />
          <path className="impulse" pathLength="100"
            d="M-8 19 C-2 16 -4 3 -14 3 S-21 -12 -10 -15" />
          <circle cx="-10" cy="-15" r="2.2" />
        </g>
      ))}
    </g>
  );
}

function Workflow() {
  const [paused, setPaused] = useState(false);

  return (
    <figure className={`workflow ${paused ? 'paused' : ''}`}>
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? 'Resume tool sequence' : 'Pause tool sequence'}
      >
        {paused ? '▶' : 'Ⅱ'}
      </button>
      <svg viewBox="0 0 360 270" role="img"
        aria-label="The user sends a question and data through a proxy to the agent. Through the proxy, the agent queries the database via MCP, preprocesses the data, trains a model and returns the model results to the user in plain language.">
        <g className="workflow-node">
          <line x1={brainPort.x} y1={brainPort.y} x2={proxy.x} y2={proxy.y} />
          {[user, database, preprocess, train].map(node => (
            <g key={node.name}>
              <line x1={proxy.x} y1={proxy.y} x2={node.x} y2={node.y} />
              <NodeMarker node={node} />
              {node === user
                ? <text x={user.x - 16} y={user.y + 32}>User</text>
                : <text textAnchor="start" x={node.x + 29} y={node.y + 5}>{node.name}</text>}
            </g>
          ))}
        </g>
        <rect className="core" x={proxy.x - 11} y={proxy.y - 11} width="22" height="22" rx="5" />
        <text x={proxy.x} y={proxy.y + 32}>Proxy</text>
        <circle className="core" cx={center.x} cy={center.y} r={radius} />
        <Brain />
        <Transfer />
        <text className="static-flow" x="180" y="254">Question + data → Model → Written answer</text>
      </svg>
    </figure>
  );
}

function CapstoneCard() {
  const video = useRef(null);
  const [showWorkflow, setShowWorkflow] = useState(false);

  function openWorkflow() {
    if (!video.current.paused) video.current.pause();
    setShowWorkflow(true);
  }

  return (
    <div className="capstone-card">
      <div className="capstone-steps" role="group" aria-label="Capstone walkthrough">
        <button type="button" aria-pressed={!showWorkflow} onClick={() => setShowWorkflow(false)}>
          <span aria-hidden="true">01</span> Demo
        </button>
        <button type="button" aria-pressed={showWorkflow} onClick={openWorkflow}>
          <span aria-hidden="true">02</span> How it works
        </button>
      </div>
      <video
        ref={video}
        hidden={showWorkflow}
        controls
        playsInline
        preload="metadata"
        aria-label="AI Data Scientist demo"
        poster={`${process.env.PUBLIC_URL}/capstone-poster.jpg`}
        src={`${process.env.PUBLIC_URL}/capstone-demo.mp4`}
      >
        <a href={`${process.env.PUBLIC_URL}/capstone-demo.mp4`}>Open the demo video</a>
      </video>
      {showWorkflow && <Workflow />}
    </div>
  );
}

export default function Capstone() {
  return (
    <section className="capstone" id="capstone">
      <div>
        <h2>My first go at building something agentic.</h2>
        <p className="section-intro">
          We built an agent that streamlines data analysis for retail businesses.
        </p>
        <a className="project-link" href="https://github.com/AI-DataScientist-UBC"
          target="_blank" rel="noopener noreferrer">Project overview &amp; demo ↗</a>
        <p className="source-note">Source code is private due to IP constraints.</p>
      </div>
      <CapstoneCard />
    </section>
  );
}
