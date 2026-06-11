import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <p>&copy; 2025 Velocity Grid. All rights reserved.</p>
        <ul className="footer-links">
          <li><Link to="/home">Home</Link></li>
          <li><Link to="/schedule">Schedule</Link></li>
          <li><Link to="/booking">Booking</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/credits">Credits</Link></li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
