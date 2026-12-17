import React from 'react';
import useInView from '../hooks/useInView';
import android from '../images/android.svg';
import bloomberg from '../images/bloomberg.svg';
import broadcom from '../images/Broadcom.png';
import dell from '../images/Dell.jpg';
import terraforma from '../images/TFS.jpg';
import ubc from '../images/UBCLogo.png';
import './MyWorkExperience.css';

const roles = [
  {
    id: 'bloomberg',
    title: 'Software Engineer',
    logoAlt: 'Bloomberg',
    duration: 'September 2026 – Present',
    team: 'Buy-Side Trading',
    imageUrl: bloomberg,
  },
  {
    id: 'resses',
    title: 'Undergraduate Research Assistant',
    company: 'UBC ReSeSS Lab',
    duration: 'January 2026 – April 2026',
    description: 'Contributed to a proof of concept that tokenizes code semantics to detect malware.',
    platform: { name: 'Android', logo: android },
    imageUrl: ubc,
  },
  {
    id: 'broadcom',
    title: 'Software Engineer Co-op',
    company: 'Broadcom Ltd.',
    team: 'Layer7 Gateway Team',
    duration: 'January 2025 – August 2025',
    imageUrl: broadcom,
  },
  {
    id: 'terraforma',
    title: 'Computer Engineer Co-op',
    company: 'Terraforma Systems Inc.',
    duration: 'September 2024 – December 2024',
    imageUrl: terraforma,
    docLink: 'https://docs.google.com/document/d/1sglPDKqv0ySVf38fhNGxYGe3SlbZX0CnMIqCIKE-gD8/edit',
  },
  {
    id: 'dell',
    title: 'Intern',
    company: 'Dell Technologies',
    duration: 'July 2024 – September 2024',
    imageUrl: dell,
  },
];

function ExperienceCard({ role, index }) {
  const { id, title, duration, company, team, imageUrl, logoAlt, platform, description, docLink } = role;

  return (
    <article id={id} tabIndex={-1} className="work-card" style={{ transitionDelay: `${index * 70}ms` }}>
      <div className="work-image-wrapper">
        <img src={imageUrl} alt={logoAlt || ''} className="work-image" />
      </div>
      <div className="work-info">
        <div className="work-meta"><span>{duration}</span></div>
        <h3>{title}</h3>
        <h4>
          {[company, team].filter(Boolean).join(' · ')}
          {platform && <img src={platform.logo} alt={platform.name} width="26" height="26" />}
        </h4>
        {(description || docLink) && (
          <ul className="work-description">
            {description && <li>{description}</li>}
            {docLink && (
              <li>
                <a href={docLink} target="_blank" rel="noopener noreferrer">
                  Placement documentation ↗
                </a>
              </li>
            )}
          </ul>
        )}
      </div>
    </article>
  );
}

export default function MyWorkExperience() {
  const [ref, inView] = useInView(0.05);

  return (
    <section
      id="work-experience"
      ref={ref}
      className={`work-experience-section${inView ? ' visible' : ''}`}
    >
      <div className="section-kicker">Experience</div>
      <h2>Industry and research</h2>
      <div className="work-experience-container">
        {roles.map((role, index) => (
          <ExperienceCard key={role.id} role={role} index={index} />
        ))}
      </div>
    </section>
  );
}
