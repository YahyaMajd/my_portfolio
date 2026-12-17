import React, { useState } from 'react';
import './ProjectDiagram.css';

export default function ProjectDiagram({ name, summary, steps, children }) {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);

  return (
    <figure className="project-diagram">
      <button type="button" aria-label={`${paused ? 'Resume' : 'Pause'} ${name}`}
        onClick={() => setPaused(!paused)}>
        {paused ? '▶' : 'Ⅱ'}
      </button>
      <svg viewBox="0 0 360 246" role="img" aria-label={summary}>
        <g fill="none" stroke="currentColor" strokeDasharray="3 4" opacity=".55">
          {steps.map(({ paths }, index) => <path key={index} d={paths.join(' ')} />)}
        </g>
        {typeof children === 'function' ? children(steps[step]) : children}
        <g className="diagram-packet" style={{ animationPlayState: paused ? 'paused' : 'running' }}
          onAnimationIteration={() => setStep(current => (current + 1) % steps.length)}>
          {steps[step].paths.map((path, index) => <path key={index} d={path} pathLength="100" />)}
        </g>
      </svg>
      <figcaption aria-hidden="true">
        {steps.map(({ caption }, index) => (
          <span key={caption} style={{ visibility: index === step ? 'visible' : 'hidden' }}>{caption}</span>
        ))}
        <span className="summary">{summary}</span>
      </figcaption>
    </figure>
  );
}
