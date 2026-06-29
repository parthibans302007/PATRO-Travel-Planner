import React from 'react';
import '../styles/home.css';

export default function Home({ setCurrentView, onSelectDestination }) {
  const handleSelect = (city) => {
    onSelectDestination(city);
    setCurrentView('trip');
  };

  return (
    <div className="home-page">
      <div className="mainc">
        <div className="m1">
          <h1 className="mt">One App for All Your Travel Planning Needs</h1>
          <p>Create detailed itineraries, explore user-shared guides, and manage your bookings seamlessly — all in one place.</p>
          <button className="start" onClick={() => setCurrentView('explore')}>
            Start planning
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </div>

        <div className="m2">
          <h1>Explore Hundreds of Places</h1>
          <p className="section-subtitle">Find inspiration for your next getaway from every corner of the world</p>
          
          <div className="pbox">
            <div className="p1" onClick={() => handleSelect('Goa')}><span>Goa</span></div>
            <div className="p2" onClick={() => handleSelect('Kerala')}><span>Kerala</span></div>
            <div className="p3" onClick={() => handleSelect('Ladakh')}><span>Ladakh</span></div>
            <div className="p4" onClick={() => handleSelect('Ooty')}><span>Ooty</span></div>
            <div className="p5" onClick={() => handleSelect('Jaipur')}><span>Jaipur</span></div>
            <div className="p6" onClick={() => handleSelect('Manali')}><span>Manali</span></div>
            <div className="p7" onClick={() => handleSelect('Andaman')}><span>Andaman</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
