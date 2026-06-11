import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const features = [
    { title: 'Global Rankings', link: '/global-ranking', btnText: 'Learn More' },
    { title: 'Explore', link: '/explore', btnText: 'Explore' },
    { title: 'Clips (Youtube)', link: 'https://www.youtube.com/playlist?list=PLfoNZDHitwjUleAqrgG-OC5gVAL2mv-Mh', btnText: 'Watch!', isExternal: true },
    { title: 'About Us', link: '/about', btnText: 'Learn More' },
    { title: 'Schedule', link: '/schedule', btnText: 'TimeTable' },
    { title: 'Registration', link: '/registration', btnText: 'Register' },
    { title: 'FeedBack', link: '#', btnText: 'Learn More' },
    { title: 'Title Page', link: '/', btnText: 'Explore' },
  ];

  return (
    <div className="home-page fade-in-up">
      <h1 className="page-title">Welcome to Velocity Grid</h1>
      <div className="cards-container">
        {features.map((item, index) => (
          <div className="card" key={index}>
            <img src="/images/card.png" alt={item.title} className="card-img" />
            <div className="card-content">
              <h3>{item.title}</h3>
              {item.isExternal ? (
                <a href={item.link} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  {item.btnText}
                </a>
              ) : (
                <Link to={item.link} className="btn-primary">
                  {item.btnText}
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
