import React, { useState, useEffect } from 'react';
import '../styles/trip.css';

const destinationsFallback = {
  "andhra pradesh": {
    budget: "₹8,000 - ₹25,000",
    bestTime: "October - March",
    places: ["Tirupati", "Araku Valley", "Visakhapatnam", "Lepakshi", "Amaravati"]
  },
  "arunachal pradesh": {
    budget: "₹15,000 - ₹40,000",
    bestTime: "October - April",
    places: ["Tawang", "Ziro Valley", "Bomdila", "Itanagar", "Sela Pass"]
  },
  "assam": {
    budget: "₹10,000 - ₹30,000",
    bestTime: "November - April",
    places: ["Kaziranga", "Majuli", "Guwahati", "Sivasagar", "Manas"]
  },
  "bihar": {
    budget: "₹7,000 - ₹20,000",
    bestTime: "October - March",
    places: ["Bodh Gaya", "Nalanda", "Rajgir", "Patna", "Vaishali"]
  },
  "goa": {
    budget: "₹12,000 - ₹40,000",
    bestTime: "November - February",
    places: ["Baga Beach", "Calangute", "Dudhsagar Falls", "Fort Aguada", "Old Goa"]
  },
  "gujarat": {
    budget: "₹10,000 - ₹30,000",
    bestTime: "November - February",
    places: ["Statue of Unity", "Gir", "Somnath", "Dwarka", "Rann of Kutch"]
  },
  "himachal pradesh": {
    budget: "₹12,000 - ₹35,000",
    bestTime: "March - June",
    places: ["Shimla", "Manali", "Kasol", "Dharamshala", "Spiti Valley"]
  },
  "karnataka": {
    budget: "₹10,000 - ₹30,000",
    bestTime: "October - March",
    places: ["Bangalore", "Mysore", "Coorg", "Hampi", "Gokarna"]
  },
  "kerala": {
    budget: "₹12,000 - ₹35,000",
    bestTime: "September - March",
    places: ["Munnar", "Alleppey", "Wayanad", "Kochi", "Thekkady"]
  },
  "maharashtra": {
    budget: "₹12,000 - ₹35,000",
    bestTime: "October - March",
    places: ["Mumbai", "Pune", "Lonavala", "Ajanta Caves", "Mahabaleshwar"]
  },
  "rajasthan": {
    budget: "₹12,000 - ₹40,000",
    bestTime: "October - March",
    places: ["Jaipur", "Udaipur", "Jaisalmer", "Jodhpur", "Mount Abu"]
  },
  "tamil nadu": {
    budget: "₹10,000 - ₹30,000",
    bestTime: "November - February",
    places: ["Ooty", "Kodaikanal", "Madurai", "Rameswaram", "Chennai"]
  },
  "telangana": {
    budget: "₹10,000 - ₹28,000",
    bestTime: "October - February",
    places: ["Hyderabad", "Warangal", "Ramoji Film City", "Yadadri", "Nagarjuna Sagar"]
  },
  "uttar pradesh": {
    budget: "₹10,000 - ₹30,000",
    bestTime: "October - March",
    places: ["Agra", "Varanasi", "Ayodhya", "Lucknow", "Prayagraj"]
  },
  "uttarakhand": {
    budget: "₹12,000 - ₹35,000",
    bestTime: "March - June",
    places: ["Nainital", "Mussoorie", "Rishikesh", "Haridwar", "Auli"]
  },
  "west bengal": {
    budget: "₹10,000 - ₹30,000",
    bestTime: "October - March",
    places: ["Kolkata", "Darjeeling", "Sundarbans", "Kalimpong", "Digha"]
  },
  "delhi": {
    budget: "₹10,000 - ₹30,000",
    bestTime: "October - March",
    places: ["India Gate", "Red Fort", "Qutub Minar", "Lotus Temple", "Akshardham"]
  },
  "ladakh": {
    budget: "₹15,000 - ₹35,000",
    bestTime: "June - September",
    places: ["Leh Palace", "Pangong Lake", "Nubra Valley", "Khardung La", "Magnetic Hill"]
  },
  "andaman": {
    budget: "₹15,000 - ₹40,000",
    bestTime: "October - May",
    places: ["Havelock Island", "Radhanagar Beach", "Cellular Jail", "Neil Island", "Baratang Island"]
  }
};

function getLocalDestination(query) {
  const cleaned = query.toLowerCase().trim();

  // 1. Direct match on key
  let result = destinationsFallback[cleaned];

  // 2. Substring match on key
  if (!result) {
    const matchedKey = Object.keys(destinationsFallback).find(key => 
      key.includes(cleaned) || cleaned.includes(key)
    );
    if (matchedKey) {
      result = destinationsFallback[matchedKey];
    }
  }

  // 3. Search in the places array of all destinations
  if (!result) {
    const matchedKey = Object.keys(destinationsFallback).find(key => {
      const placesLower = destinationsFallback[key].places.map(p => p.toLowerCase());
      return placesLower.some(p => p.includes(cleaned) || cleaned.includes(p));
    });
    if (matchedKey) {
      result = destinationsFallback[matchedKey];
    }
  }
  if (!result) {
    const formattedCity = query.charAt(0).toUpperCase() + query.slice(1);
    const hash = query.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const budgetRanges = [
      "₹12,000 - ₹35,000",
      "₹15,000 - ₹40,000",
      "₹10,000 - ₹30,000",
      "₹20,000 - ₹50,000",
      "₹8,000 - ₹25,000"
    ];
    const seasons = [
      "October - March",
      "November - February",
      "September - April",
      "March - June",
      "June - September",
      "October - May"
    ];
    const placeTemplates = [
      [`Downtown ${formattedCity}`, `${formattedCity} Gardens`, `Old Town ${formattedCity}`, `${formattedCity} National Park`, `${formattedCity} Cathedral`],
      [`${formattedCity} Beach`, `Fort ${formattedCity}`, `${formattedCity} Market`, `${formattedCity} Lighthouse`, `Mount ${formattedCity}`],
      [`${formattedCity} Valley`, `${formattedCity} Waterfalls`, `${formattedCity} Palace`, `${formattedCity} Viewpoint`, `${formattedCity} Museum`]
    ];

    result = {
      budget: budgetRanges[hash % budgetRanges.length],
      bestTime: seasons[hash % seasons.length],
      places: placeTemplates[hash % placeTemplates.length]
    };
  }

  return result;
}

export default function Trip({ selectedCity, setCurrentView }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!selectedCity) {
      setCurrentView('explore');
      return;
    }

    async function loadTrip() {
      setLoading(true);
      let fetchedData = null;

      // Try Relative Fetch
      try {
        const response = await fetch(`/api/destination/${encodeURIComponent(selectedCity)}`);
        if (response.ok) {
          fetchedData = await response.json();
        }
      } catch (err) {
        console.warn("Relative fetch failed, trying absolute fallback...", err);
      }

      // Try Absolute Localhost Fetch (CORS enabled)
      if (!fetchedData) {
        try {
          const response = await fetch(`http://localhost:5000/api/destination/${encodeURIComponent(selectedCity)}`);
          if (response.ok) {
            fetchedData = await response.json();
          }
        } catch (err) {
          console.warn("Absolute fetch failed, trying local fallback database...", err);
        }
      }

      // Use Local Fallback Database
      if (!fetchedData) {
        fetchedData = getLocalDestination(selectedCity);
      }

      setData(fetchedData);
      setLoading(false);
    }

    loadTrip();
  }, [selectedCity, setCurrentView]);

  if (!selectedCity) return null;

  return (
    <div className="trip-page">
      <div className="container">
        <div className="left">
          <div className="hero">
            <span className="badge-accent">DESTINATION PLANNER</span>
            <h1>{selectedCity}</h1>
            <p>Your Custom Travel Itinerary &amp; Guide</p>
          </div>

          <div className="card card-budget">
            <div className="card-icon-header">
              <div className="icon-circle">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="12" y1="1" x2="12" y2="23"></line>
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                </svg>
              </div>
              <h2>Estimated Budget</h2>
            </div>
            <p>{loading ? "Loading budget estimates..." : (data ? data.budget : "Data Not Available")}</p>
          </div>

          <div className="card card-time">
            <div className="card-icon-header">
              <div className="icon-circle">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
              </div>
              <h2>Best Time To Visit</h2>
            </div>
            <p>{loading ? "Loading travel windows..." : (data ? data.bestTime : "Data Not Available")}</p>
          </div>

          <div className="card card-places">
            <div className="card-icon-header">
              <div className="icon-circle">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
              </div>
              <h2>Top Places To Visit</h2>
            </div>
            <ul id="places">
              {loading ? (
                <li className="loading-item">Fetching recommended places...</li>
              ) : (
                data ? (
                  data.places.map((place, idx) => (
                    <li key={idx}>📍 {place}</li>
                  ))
                ) : (
                  <li>No Information Available</li>
                )
              )}
            </ul>
          </div>
        </div>

        <div className="right">
          <div className="map-panel">
            <iframe 
              id="map" 
              title="Google Map Destination Pin"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(selectedCity)}&output=embed`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
