import React, { useState, useEffect } from 'react';
import './Explore.css';

const Explore = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [articles, setArticles] = useState([]);

  const slides = [
    { img: '/images/logo.png', title: 'The Velocity Grid' },
    { img: '/images/card.png', title: 'Race Calendar' },
    { img: '/images/F1.png', title: 'Ultimate Speed' },
  ];

  // Fetch live news from backend proxy
  useEffect(() => {
    fetch('/api/news')
      .then((res) => res.json())
      .then((data) => {
        if (data.articles && data.articles.length > 0) {
          // Limit to top 6 news articles
          setArticles(data.articles.slice(0, 6));
        }
      })
      .catch((err) => console.error('Error fetching live news:', err));
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="explore-page fade-in-up">
      <h1 className="page-title">F1 Highlights</h1>
      
      <div className="carousel-container">
        <div className="carousel-track" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
          {slides.map((slide, index) => (
            <div className="carousel-slide" key={index}>
              <img src={slide.img} alt={slide.title} />
              <div className="slide-overlay">
                <h3>{slide.title}</h3>
              </div>
            </div>
          ))}
        </div>

        <div className="carousel-dots">
          {slides.map((_, index) => (
            <button 
              key={index} 
              className={`dot ${currentSlide === index ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </div>

      <div className="news-section">
        <h2 className="section-title">Latest News</h2>
        <div className="news-grid">
          {articles.length === 0 ? (
            <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontStyle: 'italic', textAlign: 'center', gridColumn: '1 / -1' }}>
              Loading latest news...
            </p>
          ) : (
            articles.map((news, index) => (
              <div className="news-card" key={index}>
                <div className="news-img-wrapper">
                  <img 
                    src={news.urlToImage || '/images/card.png'} 
                    alt={news.title} 
                    onError={(e) => { e.target.src = '/images/card.png'; }}
                  />
                </div>
                <div className="news-content">
                  <h4>{news.title}</h4>
                  <a 
                    href={news.url} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="read-more"
                    style={{ textDecoration: 'none', display: 'inline-block', textAlign: 'center' }}
                  >
                    Read More
                  </a>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="explore-info">
        <h3>Experience the Thrill</h3>
        <p>Formula 1 is the highest class of international racing for open-wheel single-seater formula racing cars. Dive into the world of speed, strategy, and cutting-edge technology.</p>
      </div>
    </div>
  );
};

export default Explore;
