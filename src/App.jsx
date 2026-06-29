import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Explore from './components/Explore';
import Trip from './components/Trip';
import AuthForm from './components/AuthForm';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );
  
  const [currentView, setCurrentView] = useState(() => {
    if (localStorage.getItem("isLoggedIn") !== "true") {
      return 'login';
    }
    // Read from localStorage to see if there was a saved view/city
    const savedCity = localStorage.getItem("city");
    if (savedCity) {
      return 'trip';
    }
    return 'home';
  });

  const [selectedCity, setSelectedCity] = useState(
    localStorage.getItem("city") || ''
  );

  const handleLoginSuccess = (username) => {
    localStorage.setItem("isLoggedIn", "true");
    setIsLoggedIn(true);
    
    // If a city was previously selected, restore to trip page, otherwise home
    const savedCity = localStorage.getItem("city");
    if (savedCity) {
      setSelectedCity(savedCity);
      setCurrentView('trip');
    } else {
      setCurrentView('home');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    // Preserve the city so they can see it when they log in again? Or clear it.
    // Original code did not clear city on logout, but let's clear or preserve. 
    // Let's clear so it doesn't auto-redirect on login.
    localStorage.removeItem("city");
    setSelectedCity('');
    setIsLoggedIn(false);
    setCurrentView('login');
  };

  const handleSelectDestination = (city) => {
    localStorage.setItem("city", city);
    setSelectedCity(city);
    setCurrentView('trip');
  };

  // Enforce authentication
  useEffect(() => {
    if (!isLoggedIn) {
      setCurrentView('login');
    }
  }, [isLoggedIn]);

  if (currentView === 'login') {
    return <AuthForm onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <>
      <Navbar 
        currentView={currentView} 
        setCurrentView={setCurrentView} 
        isLoggedIn={isLoggedIn} 
        onLogout={handleLogout} 
      />

      {currentView === 'home' && (
        <Home 
          setCurrentView={setCurrentView} 
          onSelectDestination={handleSelectDestination} 
        />
      )}

      {currentView === 'explore' && (
        <Explore 
          setCurrentView={setCurrentView} 
          onSelectDestination={handleSelectDestination} 
        />
      )}

      {currentView === 'trip' && (
        <Trip 
          selectedCity={selectedCity} 
          setCurrentView={setCurrentView} 
        />
      )}

      <About />
      <Contact />
      <Footer />
    </>
  );
}
