import React, { useState } from 'react';
import '../styles/login.css';

export default function AuthForm({ onLoginSuccess }) {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!username.trim() || !password.trim()) {
      setErrorMsg('Username and password are required.');
      return;
    }

    const url = isLoginMode ? '/api/auth/login' : '/api/auth/register';

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorMsg(data.message || 'Something went wrong. Please try again.');
        return;
      }

      if (isLoginMode) {
        onLoginSuccess(data.username);
      } else {
        setSuccessMsg('Registration successful! You can now log in.');
        setIsLoginMode(true);
        setPassword('');
      }
    } catch (err) {
      console.error("Auth fetch failed, using localStorage fallback...", err);
      // Fallback logic using localStorage
      const storedUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      
      if (isLoginMode) {
        // Pre-seeded hello/1234
        if (username === 'hello' && password === '1234') {
          onLoginSuccess(username);
          return;
        }

        const match = storedUsers.find(u => u.username.toLowerCase() === username.toLowerCase().trim() && u.password === password);
        if (match) {
          onLoginSuccess(match.username);
        } else {
          setErrorMsg('Invalid Username or Password');
        }
      } else {
        const normalized = username.toLowerCase().trim();
        const exists = normalized === 'hello' || storedUsers.some(u => u.username.toLowerCase() === normalized);
        if (exists) {
          setErrorMsg('Username is already taken');
          return;
        }

        storedUsers.push({ username, password });
        localStorage.setItem('registeredUsers', JSON.stringify(storedUsers));
        setSuccessMsg('Registration successful! You can now log in.');
        setIsLoginMode(true);
        setPassword('');
      }
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="logo">PATRO</div>
        <h2>{isLoginMode ? "Welcome Back" : "Join PATRO"}</h2>
        <p className="subtitle">
          {isLoginMode ? "Plan your next adventure with us" : "Create an account to start planning"}
        </p>

        {/* Tab Toggle */}
        <div className="auth-tabs">
          <button 
            type="button"
            className={`auth-tab-btn ${isLoginMode ? 'active' : ''}`}
            onClick={() => { setIsLoginMode(true); setErrorMsg(''); setSuccessMsg(''); }}
          >
            Sign In
          </button>
          <button 
            type="button"
            className={`auth-tab-btn ${!isLoginMode ? 'active' : ''}`}
            onClick={() => { setIsLoginMode(false); setErrorMsg(''); setSuccessMsg(''); }}
          >
            Sign Up
          </button>
        </div>

        {errorMsg && <div className="error-msg">⚠️ {errorMsg}</div>}
        {successMsg && <div className="success-msg">✅ {successMsg}</div>}

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="username">USERNAME</label>
            <input 
              type="text" 
              id="username" 
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          
          <div className="input-group">
            <label htmlFor="password">PASSWORD</label>
            <input 
              type="password" 
              id="password" 
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="submit-btn">
            {isLoginMode ? "Sign In" : "Register"}
          </button>
        </form>
      </div>
    </div>
  );
}
