import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setIsOpen(false);
    navigate('/registration');
    window.location.reload();
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-brand">
          <Link to={user ? "/" : "/registration"}>
            <img src="/images/logo.png" alt="Velocity Grid Logo" className="nav-logo" />
          </Link>
        </div>
        
        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <ul className="nav-list">
            {user ? (
              <>
                <li className="nav-item">
                  <Link to="/home" className="nav-link" onClick={() => setIsOpen(false)}>Home</Link>
                </li>
                <li className="nav-item">
                  <Link to="/global-ranking" className="nav-link" onClick={() => setIsOpen(false)}>Global Ranking</Link>
                </li>
                <li className="nav-item">
                  <Link to="/schedule" className="nav-link" onClick={() => setIsOpen(false)}>Schedule</Link>
                </li>
                <li className="nav-item">
                  <Link to="/explore" className="nav-link" onClick={() => setIsOpen(false)}>Explore</Link>
                </li>
                <li className="nav-item">
                  <Link to="/shopping" className="nav-link" onClick={() => setIsOpen(false)}>Shopping</Link>
                </li>
                <li className="nav-item">
                  <Link to="/about" className="nav-link" onClick={() => setIsOpen(false)}>About</Link>
                </li>
                <li className="nav-item">
                  <button onClick={handleLogout} className="nav-link logout-btn" style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#e93939', fontWeight: 'bold' }}>Logout</button>
                </li>
              </>
            ) : (
              <li className="nav-item">
                <Link to="/registration" className="nav-link" onClick={() => setIsOpen(false)}>Login / Register</Link>
              </li>
            )}
          </ul>
        </div>

        <button className="nav-toggle" onClick={() => setIsOpen(!isOpen)}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
