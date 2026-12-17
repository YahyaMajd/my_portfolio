import React, { useEffect, useState } from 'react';
import HashRing from './HashRing';
import { DormDash, Messaging, FileTransfer, Library } from './ProjectFlows';
import './MyProjects.css';

const projects = [
  {
    id: 'key-value-store',
    title: 'Distributed Key-Value Store',
    category: 'Systems',
    years: '2025 onwards',
    description: 'The store replicates key-value pairs across nodes.',
    Diagram: HashRing,
    stack: ['Distributed systems', 'Replication', 'Networking']
  },
  {
    id: 'dormdash',
    title: 'DormDash',
    category: 'Mobile',
    years: '2025 onwards',
    description: 'Students book campus moves and storage with local movers.',
    Diagram: DormDash,
    githubLink: 'https://github.com/Dormdash-CPEN321/DormDash',
    stack: ['Kotlin', 'Node.js', 'Docker']
  },
  {
    id: 'messaging',
    title: 'Text Messaging Web-Application',
    category: 'Full-stack',
    years: 'Through 2024',
    description: 'People join chat rooms and exchange messages in real time.',
    Diagram: Messaging,
    githubLink: 'https://github.com/YahyaMajd/Text-Messaging-Application',
    stack: ['WebSockets', 'Node.js', 'MongoDB']
  },
  {
    id: 'tcp',
    title: 'TCP Communication Instance',
    category: 'Networks',
    years: 'Through 2024',
    description: 'A TCP-inspired protocol recovers lost packets during file transfers.',
    Diagram: FileTransfer,
    githubLink: 'https://github.com/YahyaMajd/yayaammar-pa1',
    stack: ['C/C++', 'TCP', 'Congestion control']
  },
  {
    id: 'library',
    title: 'Video Game Library DBMS',
    category: 'Data',
    years: 'Through 2024',
    description: 'A searchable catalog connects game series, studios and players.',
    Diagram: Library,
    githubLink: 'https://github.com/YahyaMajd/Video-Game-Library-DBMS',
    stack: ['SQL', 'PHP', 'Relational design']
  },
];

function linkedProject() {
  const id = window.location.hash.slice(1);
  return projects.find(project => project.id === id);
}

function Project({ project }) {
  return (
    <article id={project.id} tabIndex={-1} aria-labelledby={`${project.id}-title`}>
      <h4 id={`${project.id}-title`}>{project.title}</h4>
      <div className="project-info">
        <project.Diagram />
        <div>
          <p className="project-description">{project.description}</p>
          <p className="stack">{project.stack.join(' · ')}</p>
          {project.githubLink ? (
            <a href={project.githubLink} target="_blank" rel="noopener noreferrer"
              className="project-link" aria-label={`View ${project.title} on GitHub`}>
              View GitHub ↗
            </a>
          ) : <span className="source-note">Repository kept private out of fairness to future students.</span>}
        </div>
      </div>
    </article>
  );
}

function MyProjects() {
  const [selected, setSelected] = useState(projects[0]);

  useEffect(() => {
    let frame;

    function followProject() {
      cancelAnimationFrame(frame);
      const project = linkedProject();
      if (!project) return;

      setSelected(project);
      // The linked article may need to mount before we can focus it.
      frame = requestAnimationFrame(() => {
        const target = document.getElementById(project.id);
        if (target) {
          target.focus({ preventScroll: true });
          target.scrollIntoView();
        }
      });
    }

    followProject();
    window.addEventListener('hashchange', followProject);
    return () => {
      window.removeEventListener('hashchange', followProject);
      cancelAnimationFrame(frame);
    };
  }, []);

  function selectProject(project) {
    if (linkedProject()) window.history.replaceState(null, '', '#projects');
    setSelected(project);
  }

  return (
    <section id="projects">
      <h2>More of my work</h2>
      <div className="project-controls" role="group" aria-label="Project filters">
        {projects.map(project => (
          <button
            key={project.id}
            type="button"
            aria-pressed={selected.id === project.id}
            onClick={() => selectProject(project)}
          >
            {project.category}
          </button>
        ))}
      </div>
      <section className="era">
        <h3>{selected.years}</h3>
        <Project key={selected.id} project={selected} />
      </section>
    </section>
  );
}

export default MyProjects;
