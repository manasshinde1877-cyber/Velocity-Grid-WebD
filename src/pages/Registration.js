import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Registration.css';

const Registration = () => {
  const navigate = useNavigate();
  const [isLoginMode, setIsLoginMode] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    gender: '',
    password: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isLoginMode ? '/api/users/login' : '/api/users/register';
    
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(isLoginMode ? {
          email: formData.email,
          password: formData.password
        } : formData),
      });

      if (response.ok) {
        const userData = await response.json();
        // Save user details and JWT token to localStorage to authenticate them
        localStorage.setItem('user', JSON.stringify(userData.user));
        localStorage.setItem('token', userData.token);
        
        setShowModal(true);
        setTimeout(() => {
          setShowModal(false);
          setFormData({ name: '', email: '', gender: '', password: '' });
          // Redirect to home page
          navigate('/home');
          // Reload window to trigger Navbar updates
          window.location.reload();
        }, 2000);
      } else {
        alert(isLoginMode ? "Invalid email or password!" : "Failed to register. Make sure the backend is running!");
      }
    } catch (error) {
      console.error("Error connecting to backend:", error);
      alert("Error connecting to the backend server.");
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  return (
    <div className="registration-page fade-in-up">
      <h1 className="page-title">{isLoginMode ? "Login to Velocity Grid" : "Join the Velocity Grid"}</h1>
      
      <div className="form-container">
        <div className="form-box">
          <div className="tab-container">
            <button 
              type="button"
              className={`tab-btn ${!isLoginMode ? 'active' : ''}`}
              onClick={() => setIsLoginMode(false)}
            >
              Register
            </button>
            <button 
              type="button"
              className={`tab-btn ${isLoginMode ? 'active' : ''}`}
              onClick={() => setIsLoginMode(true)}
            >
              Login
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            {!isLoginMode && (
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  value={formData.name}
                  onChange={handleChange}
                  required 
                  placeholder="Enter your name"
                />
              </div>
            )}

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input 
                type="email" 
                id="email" 
                value={formData.email}
                onChange={handleChange}
                required 
                placeholder="Enter your email"
              />
            </div>

            {!isLoginMode && (
              <div className="form-group">
                <label htmlFor="gender">Gender</label>
                <select 
                  id="gender" 
                  value={formData.gender}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            )}

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input 
                type="password" 
                id="password" 
                value={formData.password}
                onChange={handleChange}
                required 
                placeholder="Enter password"
              />
            </div>

            <button type="submit" className="btn-primary form-submit">
              {isLoginMode ? "Log In" : "Register Now"}
            </button>
          </form>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="success-icon">✓</div>
            <h3>{isLoginMode ? "Login Successful" : "Registration Successful"}</h3>
            <p>Welcome, <strong>{formData.name || formData.email}</strong>!</p>
            <p>Redirecting you to the home page...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Registration;
