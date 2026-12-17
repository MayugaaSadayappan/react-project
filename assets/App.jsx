
import React, { useState, useEffect } from 'react';

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link,
  useNavigate
} from 'react-router-dom';

import Practice from './pages/Practice';
import Profile from './pages/Profile';
import Login from './auth/Login';
import Signup from './auth/Signup';

import './App.css';

// NAVBAR
function Navbar() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem('codemasterUser') || 'null'
  );

  const handleLogout = () => {
    localStorage.setItem('codemasterLoggedIn','false');
    window.location.href = '/login';
  };

  return (
    <nav className="navbar">

      <div className="logo">CodeMaster</div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <a href="/#dashboard">Dashboard</a>
        <a href="/#achievements">Achievements</a>
        <a href="/#practice">Practice</a>
        <Link to="/profile">Profile</Link>
      </div>

      <div className="nav-user">
        <span>Hi, {user?.name || 'Coder'}</span>

        <button onClick={handleLogout}>
          Logout
        </button>
      </div>

    </nav>
  );
}

// DASHBOARD
function ProtectedDashboard() {

  const [progress, setProgress] = useState(() => {
    try {
      const savedProgress = JSON.parse(
        localStorage.getItem('codemasterProgress') || '[]'
      );

      return Array.isArray(savedProgress)
        ? savedProgress
        : [];

    } catch (error) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      'codemasterProgress',
      JSON.stringify(progress)
    );
  }, [progress]);

  // UPDATE PROGRESS
  const handleProgressUpdate = (data) => {

    setProgress((previousProgress) => {

      const existing = previousProgress.find(
        (item) => item.problemId === data.problemId
      );

      if (existing) {

        return previousProgress.map((item) => {

          if (item.problemId === data.problemId) {

            return {
              ...item,
              attempts: (item.attempts || 0) + 1,
              passed: data.passed,
              total: data.total,
              solved: item.solved || data.accepted,
              perfectSolved:
                item.perfectSolved || data.accepted
            };

          }

          return item;

        });

      }

      return [
        ...previousProgress,
        {
          problemId: data.problemId,
          attempts: 1,
          passed: data.passed,
          total: data.total,
          solved: data.accepted,
          perfectSolved: data.accepted
        }
      ];

    });

  };

  // DASHBOARD STATISTICS
  const attempted = progress.length;

  const solved = progress.filter(
    (item) => item.solved
  ).length;

  const passedTests = progress.reduce(
    (sum, item) => sum + (item.passed || 0),
    0
  );

  const totalTests = progress.reduce(
    (sum, item) => sum + (item.total || 0),
    0
  );

  const totalAttempts = progress.reduce(
    (sum, item) => sum + (item.attempts || 0),
    0
  );

  const successRate = totalTests > 0
    ? Math.round((passedTests / totalTests) * 100)
    : 0;

  // ACHIEVEMENTS
  const achievements = [

    {
      title: 'First Step',
      description: 'Solve your first coding problem.',
      unlocked: solved >= 1
    },

    {
      title: 'Problem Solver',
      description: 'Solve 5 coding problems.',
      unlocked: solved >= 5
    },

    {
      title: 'Perfect Coder',
      description: 'Successfully pass all test cases.',
      unlocked: progress.some(
        (item) => item.perfectSolved
      )
    },

    {
      title: 'Dedicated Coder',
      description: 'Complete 10 coding submissions.',
      unlocked: totalAttempts >= 10
    }

  ];

  return (

    <div className="app-container">

      <Navbar />

      {/* DASHBOARD */}
      <section className="dashboard" id="dashboard">

        <h1>Welcome to CodeMaster! 🚀</h1>

        <p>
          Practice coding, improve your skills and
          become a better programmer.
        </p>

        <div className="stats-container">

          <div className="stat-card">
            <h2>{attempted}</h2>
            <p>Problems Attempted</p>
          </div>

          <div className="stat-card">
            <h2>{solved}</h2>
            <p>Problems Solved</p>
          </div>

          <div className="stat-card">
            <h2>{passedTests}</h2>
            <p>Test Cases Passed</p>
          </div>

          <div className="stat-card">
            <h2>{successRate}%</h2>
            <p>Success Rate</p>
          </div>

        </div>

        <div className="progress-card">

          <h2>Your Coding Progress</h2>

          <div className="progress-bar">

            <div
              className="progress-fill"
              style={{ width: `${successRate}%` }}
            ></div>

          </div>

          <p>{successRate}% Overall Success</p>

        </div>

      </section>

      {/* ACHIEVEMENTS */}
      <section
        className="achievements-section"
        id="achievements"
      >

        <h2>🏆 Your Achievements</h2>

        <div className="achievement-container">

          {achievements.map((achievement, index) => (

            <div
              className="achievement-card"
              key={index}
            >

              <h3>{achievement.title}</h3>

              <p>{achievement.description}</p>

              <span
                className={
                  achievement.unlocked
                    ? 'achievement-unlocked'
                    : 'achievement-locked'
                }
              >

                {achievement.unlocked
                  ? '✓ Unlocked'
                  : '🔒 Locked'}

              </span>

            </div>

          ))}

        </div>

      </section>

      {/* PRACTICE */}
      <section
        className="practice-section"
        id="practice"
      >

        <h2>💻 Coding Practice</h2>

        <Practice
          onProgressUpdate={handleProgressUpdate}
        />

      </section>

    </div>

  );

}

// PROFILE PAGE
function ProtectedProfile() {

  return (

    <div className="app-container">

      <Navbar />

      <Profile />

    </div>

  );

}

// ROUTING
function AppRoutes() {

  const isLoggedIn =
    localStorage.getItem('codemasterLoggedIn') === 'true';

  return (

    <Routes>

      <Route
        path="/"
        element={
          isLoggedIn
            ? <ProtectedDashboard />
            : <Navigate to="/login" replace />
        }
      />

      <Route
        path="/profile"
        element={
          isLoggedIn
            ? <ProtectedProfile />
            : <Navigate to="/login" replace />
        }
      />

      <Route
        path="/login"
        element={
          isLoggedIn
            ? <Navigate to="/" replace />
            : <Login />
        }
      />

      <Route
        path="/signup"
        element={
          isLoggedIn
            ? <Navigate to="/" replace />
            : <Signup />
        }
      />

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

    </Routes>

  );

}

// MAIN APP
function App() {

  return (

    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>

  );

}

export default App;
