import React, { useEffect, useState } from 'react';
import './MyProjects.css';
import TCPImage from '../images/TCP1.png'
import TextImage from '../images/texts.jpg'
import DBMSImage from '../images/DBMS.jpg'
import dormDash from '../images/dormdash.webp';
import KVSTORE from '../images/KVStore.png'

const projects = [
  {
    id: 'key-value-store',
    title: 'Distributed Key-Value Store',
    category: 'Systems',
    description: 'A distributed storage project focused on replication, fault tolerance, consistency tradeoffs, and clean server-to-server communication.',
    imageUrl: KVSTORE,
    githubLink: '',
    stack: ['Go', 'Distributed systems', 'Replication', 'Networking']
  },
  {
    id: 'dormdash',
    title: 'DormDash',
    category: 'Mobile',
    description: 'A campus moving app where students schedule pickup, storage, and return of their belongings. A Dockerized Node.js server handles requests.',
    imageUrl: dormDash,
    githubLink: 'https://github.com/Dormdash-CPEN321/DormDash',
    stack: ['Kotlin', 'Node.js', 'Docker']
  },
  {
    id: 'messaging',
    title: 'Text Messaging Web-Application',
    category: 'Full-stack',
    description: 'A real-time messaging application with web clients, chat flows, and backend support for live communication.',
    imageUrl: TextImage,
    githubLink: 'https://github.com/YahyaMajd/Text-Messaging-Application',
    stack: ['React', 'Node.js', 'Realtime']
  },
  {
    id: 'tcp',
    title: 'TCP Communication Instance',
    category: 'Networks',
    description: 'A TCP-style communication instance for reliable file transfer, including retransmission behavior and congestion-control logic.',
    imageUrl: TCPImage,
    githubLink: 'https://github.com/YahyaMajd/yayaammar-pa1',
    stack: ['C/C++', 'TCP', 'Congestion control']
  },
  {
    id: 'library',
    title: 'Video Game Library DBMS',
    category: 'Data',
    description: 'A relational database project with a PHP web interface for editing, querying, and managing a video game library.',
    imageUrl: DBMSImage,
    githubLink: 'https://github.com/YahyaMajd/Video-Game-Library-DBMS',
    stack: ['SQL', 'PHP', 'Relational design']
  },
];

const filters = [...new Set(projects.map(project => project.category))];
const eras = [
  { years: '2025 onwards', ids: ['key-value-store', 'dormdash'] },
  { years: 'Through 2024', ids: ['messaging', 'tcp', 'library'] },
];

function clearProjectHash() {
  if (projects.some(project => window.location.hash === `#${project.id}`)) {
    window.history.replaceState(null, '', '#projects');
  }
}

function Project({ project }) {
  return (
    <article id={project.id} tabIndex={-1} aria-labelledby={`${project.id}-title`}>
      <h4 id={`${project.id}-title`}>{project.title}</h4>
      <div className="project-info">
        <img src={project.imageUrl} alt="" loading="lazy" />
        <div>
          <p>{project.description}</p>
          <p className="stack">{project.stack.join(' · ')}</p>
          {project.githubLink ? (
            <a href={project.githubLink} target="_blank" rel="noopener noreferrer"
              className="project-link" aria-label={`View ${project.title} on GitHub`}>
              View GitHub ↗
            </a>
          ) : <span className="private">Repository kept private out of fairness to future students.</span>}
        </div>
      </div>
    </article>
  );
}

function MyProjects() {
  const [filter, setFilter] = useState('Systems');

  useEffect(() => {
    // A direct link can point to a project hidden by the current filter.
    function followProject() {
      const id = window.location.hash.slice(1);
      const linked = projects.find(project => project.id === id);
      if (!linked) return;
      setFilter(linked.category);
      requestAnimationFrame(() => {
        const target = document.getElementById(id);
        if (target) {
          target.focus({ preventScroll: true });
          target.scrollIntoView();
        }
      });
    }
    followProject();
    window.addEventListener('hashchange', followProject);
    return () => window.removeEventListener('hashchange', followProject);
  }, []);

  return (
    <section id="projects" className="projects-section">
      <h2>More of my work</h2>
      <div className="project-controls" role="group" aria-label="Project filters">
        {filters.map(category => (
          <button key={category} aria-pressed={filter === category}
            type="button" onClick={() => {
              clearProjectHash();
              setFilter(category);
            }}>
            {category}
          </button>
        ))}
      </div>
      {eras.map(({ years, ids }) => {
        const visible = projects.filter(project => ids.includes(project.id) &&
          project.category === filter);
        if (!visible.length) return null;
        return (
          <section className="era" key={years}>
            <h3>{years}</h3>
            <div key={filter}>
              {visible.map(project => (
                <Project key={project.id} project={project} />
              ))}
            </div>
          </section>
        );
      })}
    </section>
  );
}

export default MyProjects;
