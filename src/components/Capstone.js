import React, { useState } from 'react';
import './Capstone.css';

const tools = [
  { name: 'Clean data', x: 72, y: 56, delay: '0.4s' },
  { name: 'Aggregate', x: 288, y: 56, delay: '2.4s' },
  { name: 'Preprocess', x: 72, y: 206 },
  { name: 'Train model', x: 288, y: 206 },
];

function Brain() {
  return (
    <g className="brain" transform="translate(180 131)">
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

function Capstone() {
  const [paused, setPaused] = useState(false);

  return (
    <section className="capstone" id="capstone">
      <div>
        <h2>My first go at building something agentic.</h2>
        <p className="section-intro">
          We built an agent that turns questions about retail data into multi-step analyses.
        </p>
        <a className="project-link" href="https://github.com/AI-DataScientist-UBC"
          target="_blank" rel="noopener noreferrer">Project overview &amp; demo ↗</a>
        <p className="source-note">Source code is private due to IP constraints.</p>
      </div>
      <figure className={`workflow ${paused ? 'paused' : ''}`}>
        <button type="button" onClick={() => setPaused(!paused)}
          aria-label={paused ? 'Resume tool sequence' : 'Pause tool sequence'}>
          {paused ? '▶' : 'Ⅱ'}
        </button>
        <svg viewBox="0 0 360 258" role="img"
          aria-label="Claude calls Clean data, receives cleaned rows, then calls Aggregate and receives monthly totals. Preprocessing and model training are skipped.">
          {tools.map(({ name, x, y, delay }) => (
            <g key={name} className={delay ? 'chosen' : 'unused'}
              style={/** @type {React.CSSProperties} */ ({ '--delay': delay, '--dx': `${x - 180}px`, '--dy': `${y - 131}px` })}>
              <line x1="180" y1="131" x2={x} y2={y} />
              <circle cx={x} cy={y} r="4" />
              <text x={x} y={y < 131 ? y - 15 : y + 26}>{name}</text>
              {delay && <circle className="packet" cx="180" cy="131" r="5" />}
            </g>
          ))}
          <circle className="core" cx="180" cy="131" r="44" />
          <Brain />
          <g className="result" transform="translate(0 40)">
            <path d="M157 156v-8m9 8v-5m9 5v-11m9 11v-7m9 7v-9m9 9v-13" />
          </g>
        </svg>
      </figure>
    </section>
  );
}

export default Capstone;
