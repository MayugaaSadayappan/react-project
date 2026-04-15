import React from 'react';
import Practice from './pages/Practice';
import './App.css';

function App() {
  return (
    <div className="App">
      <nav style={{ padding: '20px', background: '#333', color: '#fff', textAlign: 'center' }}>
        <h1 style={{ margin: 0 }}>Online Coding Practice Platform</h1>
      </nav>
      <main>
        <Practice />
      </main>
    </div>
  );
}

export default App;