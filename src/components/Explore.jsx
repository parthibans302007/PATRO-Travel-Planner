import React, { useState } from 'react';
import ldImage from '../../ld.png';
import '../styles/explore.css';

export default function Explore({ setCurrentView, onSelectDestination }) {
  const [cityInput, setCityInput] = useState('');

  const handleStartPlanning = (e) => {
    if (e) e.preventDefault();
    if (!cityInput.trim()) {
      alert("Enter a destination");
      return;
    }
    onSelectDestination(cityInput.trim());
    setCurrentView('trip');
  };

  const selectCardCity = (cityName) => {
    setCityInput(cityName);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="explore-page">
      <section className="hero">
        <div className="overlay">
          <h1>
            PLAN YOUR <br />
            <span>PERFECT TRIP</span>
          </h1>

          <p>Discover amazing places and create unforgettable memories.</p>

          <div className="trip-search-wrapper">
            <form onSubmit={handleStartPlanning} className="trip-search">
              <div className="search-input-container">
                <svg className="search-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
                <input 
                  type="text" 
                  value={cityInput}
                  onChange={(e) => setCityInput(e.target.value)}
                  placeholder="Where do you want to go? (e.g. Goa, Ladakh...)" 
                />
              </div>

              <button type="submit">
                Start Planning
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="popular">
        <div className="section-container">
          <h2>Popular Destinations</h2>
          <div className="accent-bar"></div>

          <div className="cards">
            <div className="card" onClick={() => selectCardCity('ladakh')}>
              <div className="card-image-wrapper">
                <img src={ldImage} alt="Ladakh" />
              </div>
              <div className="card-content">
                <span className="badge">Adventure</span>
                <h3>Ladakh</h3>
                <p>Land of High Passes</p>
              </div>
            </div>

            <div className="card" onClick={() => selectCardCity('goa')}>
              <div className="card-image-wrapper">
                <img src="https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1200" alt="Goa" />
              </div>
              <div className="card-content">
                <span className="badge">Beach</span>
                <h3>Goa</h3>
                <p>Beaches & Nightlife</p>
              </div>
            </div>

            <div className="card" onClick={() => selectCardCity('kerala')}>
              <div className="card-image-wrapper">
                <img src="https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1200" alt="Kerala" />
              </div>
              <div className="card-content">
                <span className="badge">Nature</span>
                <h3>Kerala</h3>
                <p>God's Own Country</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="section-container">
          <h2>Why Choose PATRO?</h2>
          <div className="accent-bar"></div>

          <div className="feature-grid">
            <div className="feature">
              <div className="feature-icon">💰</div>
              <h3>Budget Planning</h3>
              <p>Get custom cost estimates tailored to your style of travel.</p>
            </div>

            <div className="feature">
              <div className="feature-icon">📅</div>
              <h3>Best Time</h3>
              <p>Know exactly when to pack your bags for the ultimate climate.</p>
            </div>

            <div className="feature">
              <div className="feature-icon">📍</div>
              <h3>Google Maps</h3>
              <p>See precise pins and visual routes directly on our dashboard.</p>
            </div>

            <div className="feature">
              <div className="feature-icon">🏞️</div>
              <h3>Top Attractions</h3>
              <p>Discover hand-picked landmarks, activities, and must-sees.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="featured-banner-wrapper">
        <div className="featured">
          <div className="featured-overlay">
            <h2>Ladakh - The Land Of High Passes</h2>
            <p>
              Explore breathtaking mountains, crystal blue lakes, ancient monasteries, and thrilling road trip adventures.
            </p>

            <button onClick={() => selectCardCity('ladakh')}>
              Explore Ladakh
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
