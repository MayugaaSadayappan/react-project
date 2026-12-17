
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    try {
      const savedUser = JSON.parse(
        localStorage.getItem('codemasterUser') || 'null'
      );

      if (!savedUser) {
        setError('Account not found. Please sign up first.');
        return;
      }

      const enteredEmail = email.trim().toLowerCase();
      const savedEmail = savedUser.email.trim().toLowerCase();

      if (
        savedEmail === enteredEmail &&
        savedUser.password === password
      ) {
        localStorage.setItem('codemasterLoggedIn', 'true');

        // Refresh and open dashboard
        window.location.href = '/';
      } else {
        setError('Invalid email or password.');
      }
    } catch (err) {
      setError('Unable to login. Please try again.');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">CodeMaster</div>

        <h1>Welcome Back!</h1>
        <p className="auth-subtitle">
          Continue your coding journey.
        </p>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && (
            <p className="auth-error">{error}</p>
          )}

          <button type="submit" className="auth-button">
            Login to CodeMaster
          </button>
        </form>

        <p className="auth-switch">
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}
