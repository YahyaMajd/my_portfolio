// src/components/WorkExperience.js
import React from 'react';
import './MyWorkExperience.css';
import useInView from '../hooks/useInView';
import android from '../images/android.svg';
import Bloomberg from '../images/bloomberg.svg';
import DELLImage from '../images/Dell.jpg'
import TFSImage from '../images/TFS.jpg'
import BroadcomImage from '../images/Broadcom.png'
import UBCImage from '../images/UBCLogo.png'
const WorkExperience = () => {
  
  const workExperience = [
    {
      id: 'bloomberg',
      title: 'Software Engineer',
      logoAlt: 'Bloomberg',
      duration: 'September 2026 – Present',
      team: 'Buy-Side Trading',
      imageUrl: Bloomberg
    },
    {
      id: 'resses',
      title: 'Undergraduate Research Assistant',
      company: 'UBC ReSeSS Lab',
      duration: 'January 2026 – April 2026',
      description: 'Contributed to a proof of concept that tokenizes code semantics to detect malware.',
      platform: { name: 'Android', logo: android },
      imageUrl: UBCImage,
      docLink: '',
    },
    {
      id: 'broadcom',
      title: 'Software Engineer Co-op',
      company: 'Broadcom Ltd.',
      team: 'Layer7 Gateway Team',
      duration: 'January 2025 – August 2025',
      imageUrl: BroadcomImage,
      docLink: '',
    },
    {
      id: 'terraforma',
      title: 'Computer Engineer Co-op',
      company: 'Terraforma Systems Inc.',
      duration: 'September 2024 – December 2024',
      imageUrl: TFSImage,
      docLink: 'https://docs.google.com/document/d/1sglPDKqv0ySVf38fhNGxYGe3SlbZX0CnMIqCIKE-gD8/edit',
    },
    {
      id: 'dell',
      title: 'Intern',
      company: 'Dell Technologies',
      duration: 'July 2024 – September 2024',
      imageUrl: DELLImage
    }
  ];

  const [ref, inView] = useInView({ threshold: 0.05, once: false });

  return (
    <section
      id="work-experience"
      ref={ref}
      className={`work-experience-section reveal ${inView ? 'visible' : ''}`}
    >
      <div className="section-kicker">Experience</div>
      <h2>Industry and research</h2>
      <div className={`work-experience-container reveal-stagger ${inView ? 'visible' : ''}`}>
        {workExperience.map((experience, idx) => (
          <article
            id={experience.id}
            tabIndex={-1}
            key={experience.id}
            className="work-card"
            style={{ transitionDelay: `${idx * 70}ms` }}
          >
            <div className="work-image-wrapper">
              <img src={experience.imageUrl} alt={experience.logoAlt || ''} className="work-image" />
            </div>
            <div className="work-info">
              <div className="work-meta">
                {experience.duration && <span>{experience.duration}</span>}
              </div>
              <h3>{experience.title}</h3>
              <h4>
                {[experience.company, experience.team].filter(Boolean).join(' · ')}
                {experience.platform && (
                  <img src={experience.platform.logo} alt={experience.platform.name} width="26" height="26" />
                )}
              </h4>
              {(experience.description || experience.docLink) && (
                <ul className="work-description">
                  {experience.description && <li>{experience.description}</li>}
                  {experience.docLink && (
                    <li><a href={experience.docLink} target="_blank" rel="noopener noreferrer">Placement documentation ↗</a></li>
                  )}
                </ul>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default WorkExperience;
