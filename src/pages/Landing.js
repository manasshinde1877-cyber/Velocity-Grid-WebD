import React from 'react';
import { Link } from 'react-router-dom';
import './Landing.css';

const Landing = () => {
  return (
    <div className="landing-page">
      <div className="landing-content">
        <h1 className="landing-title fade-in-up">Velocity<br />Grid</h1>
        <div className="landing-buttons fade-in-up">
          <Link to="/home" className="btn-outline">Get Started</Link>
        </div>
      </div>
      <div className="landing-image-container fade-in-up">
        <img src="/images/F1.png" alt="F1 Car" className="landing-car" />
      </div>
    </div>
  );
};

export default Landing;
