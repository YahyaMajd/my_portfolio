import React from 'react';
import './Navbar.css';
import linkedIn from '../images/linkedin.svg';

const Navbar = () => (
  <nav className="navbar" aria-label="Primary">
    <a href="#top" className="navbar-brand" aria-label="Back to top">YA</a>
    <div className="navbar-links">
      <a href="#work-experience" className="navbar-link">Experience</a>
      <a href="#capstone" className="navbar-link">Capstone</a>
      <a href="#projects" className="navbar-link">Projects</a>
    </div>
    <a className="linkedin" href="https://www.linkedin.com/in/yahya-abouelmagd/"
      target="_blank" rel="noopener noreferrer">
      <img src={linkedIn} alt="Yahya Abouelmagd on LinkedIn" width="25" height="25" />
    </a>
  </nav>
);

export default Navbar;
