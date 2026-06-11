import React from 'react';
import './About.css';

const About = () => {
  const team = [
    { name: 'Om', role: 'Designed the registration form' },
    { name: 'Lucky', role: 'Made global ranking page' },
    { name: 'Manas', role: 'Handled CSS Animations and Carousel' },
    { name: 'Vagish', role: 'Handled CSS of about page' },
    { name: 'Tanuj', role: 'Handled HTML of Home Page' },
    { name: 'Ashish', role: 'Handled CSS of Home Page' },
    { name: 'Todarmal', role: 'Made schedule page' },
    { name: 'Laxit', role: 'Designed navigation bar and footer' },
    { name: 'Yashveer', role: 'Handled HTML of about page' },
    { name: 'Chitraksh', role: 'Designed Title Page' },
  ];

  return (
    <div className="about-page fade-in-up">
      <h1 className="page-title">Meet the Team</h1>
      <div className="team-container">
        {team.map((member, index) => (
          <div className="team-card" key={index} style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="team-img-wrapper">
              <img src="/images/prof.png" alt={member.name} className="team-img" />
            </div>
            <h3>{member.name}</h3>
            <p>{member.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;
