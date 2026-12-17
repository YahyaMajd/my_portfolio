import React, { useEffect, useState } from 'react';
import { RiscV, EncryptionLoop } from './HardwareFlows';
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
    sourceNote: 'Repository kept private out of fairness to future students.',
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
  {
    id: 'risc-v',
    tab: 'Processor',
    title: 'RISC-V CPU',
    category: 'Hardware',
    years: '2022–2023',
    description: 'I built a RISC-V processor in Verilog.',
    Diagram: RiscV,
    stack: ['Verilog', 'Computer architecture']
  },
  {
    id: 'encryption-loop',
    tab: 'Encryption',
    title: 'Multicore Encryption & Decryption',
    category: 'Hardware',
    years: '2022–2023',
    description: 'I designed a hardware loop that encrypts and decrypts data across multiple cores.',
    Diagram: EncryptionLoop,
    stack: ['Digital design', 'Parallel processing']
  },
];

const categories = [...new Set(projects.map(project => project.category))];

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
          {project.githubLink && (
            <a href={project.githubLink} target="_blank" rel="noopener noreferrer"
              className="project-link" aria-label={`View ${project.title} on GitHub`}>
              View GitHub ↗
            </a>
          )}
          {project.sourceNote && <span className="source-note">{project.sourceNote}</span>}
        </div>
      </div>
    </article>
  );
}

function MyProjects() {
  const [selected, setSelected] = useState(projects[0]);
  const siblings = projects.filter(project => project.category === selected.category);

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
        {categories.map(name => (
          <button
            key={name}
            type="button"
            aria-pressed={selected.category === name}
            onClick={() => selectProject(projects.find(project => project.category === name))}
          >
            {name}
          </button>
        ))}
      </div>
      <section className="era">
        {siblings.length > 1 && (
          <div className="project-subtabs" role="group" aria-label={`${selected.category} projects`}>
            {siblings.map(project => (
              <button type="button" key={project.id} aria-pressed={selected === project}
                onClick={() => selectProject(project)}>
                {project.tab}
              </button>
            ))}
          </div>
        )}
        <h3>{selected.years}</h3>
        <Project key={selected.id} project={selected} />
      </section>
    </section>
  );
}

export default MyProjects;
