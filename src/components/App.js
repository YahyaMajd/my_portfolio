import React from 'react';
import './App.css';
import '../reveal.css';
import Navbar from './Navbar';
import MyProjects from './MyProjects';
import MyWorkExperience from './MyWorkExperience';
import Capstone from './Capstone';
import portrait from '../images/Yahya.jpg';
import bloomberg from '../images/bloomberg.svg';

function App() {
  return (
    <div className="App" id="top">
      <Navbar />
      <header className="app-header">
        <div className="header-content">
          <div className="header-info">
            <h1>Yahya<br />Abouelmagd</h1>
            <div className="institutions">
              <span className="crest" role="img" aria-label="University of British Columbia" />
              <img src={bloomberg} alt="Bloomberg" width="138" />
            </div>
          </div>
          <div className="hero-portrait">
            <img src={portrait} alt="Yahya Abouelmagd" />
          </div>
        </div>
      </header>
      <main>
        <MyWorkExperience />
        <Capstone />
        <MyProjects />
      </main>
      <footer>© 2026 Yahya Abouelmagd. Built with React.</footer>
    </div>
  );
}

export default App;
