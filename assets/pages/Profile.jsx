
import React, { useState } from 'react';

export default function Profile() {
  const savedUser = JSON.parse(
    localStorage.getItem('codemasterUser') || 'null'
  );

  const [name, setName] = useState(savedUser?.name || 'Coder');
  const [email, setEmail] = useState(savedUser?.email || '');
  const [editMode, setEditMode] = useState(false);
  const [message, setMessage] = useState('');

  const [editName, setEditName] = useState(name);
  const [editEmail, setEditEmail] = useState(email);

  // READ CODING PROGRESS
  const progressData = (() => {
    try {
      const data = JSON.parse(
        localStorage.getItem('codemasterProgress') || '[]'
      );
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  })();

  const problemsAttempted = progressData.length;

  const problemsSolved = progressData.filter(
    (item) => item.solved
  ).length;

  const totalSubmissions = progressData.reduce(
    (sum, item) => sum + (item.attempts || 0),
    0
  );

  const passedTests = progressData.reduce(
    (sum, item) => sum + (item.passed || 0),
    0
  );

  const totalTests = progressData.reduce(
    (sum, item) => sum + (item.total || 0),
    0
  );

  const successRate = totalTests > 0
    ? Math.round((passedTests / totalTests) * 100)
    : 0;

  const initial = name.charAt(0).toUpperCase();

  const styles = {
    page: {
      minHeight: '85vh',
      background: '#0f172a',
      padding: '45px 20px',
      display: 'flex',
      justifyContent: 'center',
      boxSizing: 'border-box'
    },
    wrapper: {
      width: '100%',
      maxWidth: '900px'
    },
    card: {
      background: '#1e293b',
      border: '1px solid #334155',
      borderRadius: '22px',
      padding: '35px',
      textAlign: 'center',
      boxShadow: '0 15px 40px rgba(0,0,0,0.3)'
    },
    avatar: {
      width: '95px',
      height: '95px',
      borderRadius: '50%',
      background: 'linear-gradient(135deg, #38bdf8, #6366f1)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto 18px',
      color: 'white',
      fontSize: '42px',
      fontWeight: 'bold'
    },
    heading: {
      color: '#f8fafc',
      fontSize: '28px',
      margin: '10px 0'
    },
    welcome: {
      color: '#94a3b8',
      marginBottom: '28px'
    },
    details: {
      display: 'flex',
      flexDirection: 'column',
      gap: '14px',
      textAlign: 'left'
    },
    info: {
      background: '#0f172a',
      padding: '18px',
      borderRadius: '12px',
      border: '1px solid #334155'
    },
    label: {
      color: '#94a3b8',
      fontSize: '13px',
      display: 'block',
      marginBottom: '8px'
    },
    value: {
      color: '#f8fafc',
      fontSize: '16px',
      margin: 0,
      overflowWrap: 'anywhere'
    },
    input: {
      width: '100%',
      padding: '12px',
      boxSizing: 'border-box',
      borderRadius: '8px',
      border: '1px solid #475569',
      background: '#1e293b',
      color: 'white',
      fontSize: '15px'
    },
    button: {
      padding: '12px 22px',
      border: 'none',
      borderRadius: '8px',
      color: 'white',
      fontWeight: 'bold',
      cursor: 'pointer',
      margin: '18px 5px 0'
    },
    sectionTitle: {
      color: '#f8fafc',
      textAlign: 'left',
      fontSize: '22px',
      margin: '35px 0 18px'
    },
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
      gap: '15px'
    },
    statCard: {
      background: '#1e293b',
      border: '1px solid #334155',
      borderRadius: '15px',
      padding: '22px 12px',
      textAlign: 'center'
    },
    statNumber: {
      color: '#38bdf8',
      fontSize: '30px',
      fontWeight: 'bold',
      margin: '0 0 8px'
    },
    statLabel: {
      color: '#cbd5e1',
      fontSize: '13px',
      margin: 0
    }
  };

  const handleSave = (e) => {
    e.preventDefault();

    const updatedUser = {
      ...savedUser,
      name: editName.trim(),
      email: editEmail.trim()
    };

    localStorage.setItem(
      'codemasterUser',
      JSON.stringify(updatedUser)
    );

    setName(updatedUser.name);
    setEmail(updatedUser.email);
    setEditMode(false);
    setMessage('Profile updated successfully!');
  };

  const handleEdit = () => {
    setEditName(name);
    setEditEmail(email);
    setMessage('');
    setEditMode(true);
  };

  const handleCancel = () => {
    setEditMode(false);
    setMessage('');
  };

  return (
    <div style={styles.page}>
      <div style={styles.wrapper}>

        {/* PROFILE CARD */}
        <div style={styles.card}>

          <div style={styles.avatar}>{initial}</div>

          <h1 style={styles.heading}>My Profile</h1>

          <p style={styles.welcome}>
            Welcome to CodeMaster, {name}!
          </p>

          {message && (
            <p style={{ color: '#4ade80' }}>{message}</p>
          )}

          {editMode ? (
            <form onSubmit={handleSave}>
              <div style={styles.details}>

                <div style={styles.info}>
                  <label style={styles.label}>FULL NAME</label>
                  <input
                    style={styles.input}
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    required
                  />
                </div>

                <div style={styles.info}>
                  <label style={styles.label}>EMAIL ADDRESS</label>
                  <input
                    style={styles.input}
                    type="email"
                    value={editEmail}
                    onChange={(e) => setEditEmail(e.target.value)}
                    required
                  />
                </div>

              </div>

              <button
                type="submit"
                style={{ ...styles.button, background: '#16a34a' }}
              >
                Save Changes
              </button>

              <button
                type="button"
                onClick={handleCancel}
                style={{ ...styles.button, background: '#64748b' }}
              >
                Cancel
              </button>
            </form>
          ) : (
            <>
              <div style={styles.details}>

                <div style={styles.info}>
                  <span style={styles.label}>👤 FULL NAME</span>
                  <h3 style={styles.value}>{name}</h3>
                </div>

                <div style={styles.info}>
                  <span style={styles.label}>✉️ EMAIL ADDRESS</span>
                  <h3 style={styles.value}>{email}</h3>
                </div>

                <div style={styles.info}>
                  <span style={styles.label}>🟢 ACCOUNT STATUS</span>
                  <h3 style={{ color: '#4ade80', margin: 0 }}>
                    ● Active
                  </h3>
                </div>

              </div>

              <button
                onClick={handleEdit}
                style={{
                  ...styles.button,
                  background: 'linear-gradient(135deg, #0ea5e9, #6366f1)'
                }}
              >
                ✏️ Edit Profile
              </button>
            </>
          )}

        </div>

        {/* CODING STATISTICS */}
        <h2 style={styles.sectionTitle}>
          📊 My Coding Statistics
        </h2>

        <div style={styles.statsGrid}>

          <div style={styles.statCard}>
            <h2 style={styles.statNumber}>
              {problemsAttempted}
            </h2>
            <p style={styles.statLabel}>Problems Attempted</p>
          </div>

          <div style={styles.statCard}>
            <h2 style={styles.statNumber}>
              {problemsSolved}
            </h2>
            <p style={styles.statLabel}>Problems Solved</p>
          </div>

          <div style={styles.statCard}>
            <h2 style={styles.statNumber}>
              {totalSubmissions}
            </h2>
            <p style={styles.statLabel}>Total Submissions</p>
          </div>

          <div style={styles.statCard}>
            <h2 style={styles.statNumber}>
              {successRate}%
            </h2>
            <p style={styles.statLabel}>Success Rate</p>
          </div>

        </div>

        <p style={{
          color: '#64748b',
          textAlign: 'center',
          fontSize: '13px',
          marginTop: '25px'
        }}>
          Keep Learning, Keep Coding! 🚀
        </p>

      </div>
    </div>
  );
}
