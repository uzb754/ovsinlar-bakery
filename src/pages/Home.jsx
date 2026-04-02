import React from 'react';

const Home = ({ heroImg }) => {
  return (
    <div className="home-hero container">
      <div className="hero-banner" style={{ backgroundImage: `url(${heroImg})` }}>
        <div className="hero-overlay">
          <div className="hero-text-box">
            <span className="mini-badge">YANGI TA'MLAR MARKAZI</span>
            <h1>Lazzat va Sifat <span>Markazi.</span></h1>
            <p>Toshkent, Sergeli, Qumariq ko'chasidagi eng shirin maskan.</p>
            <div className="hero-actions">
              <button className="btn-primary">Buyurtma berish</button>
              <button className="btn-secondary">Batafsil</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;