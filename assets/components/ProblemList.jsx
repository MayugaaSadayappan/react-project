import React from 'react';

function ProblemList({ onSelectProblem }) {
  const problems = [
    { id: 1, title: "Two Sum", difficulty: "Easy" },
    { id: 2, title: "Reverse String", difficulty: "Easy" },
    { id: 3, title: "Palindrome Check", difficulty: "Medium" }
  ];

  return (
    <div className="problem-list" style={{ flex: 1, padding: '20px', borderRight: '2px solid #eee' }}>
      <h3>Problems</h3>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {problems.map(p => (
          <li key={p.id} 
              onClick={() => onSelectProblem(p)}
              style={{ padding: '10px', marginBottom: '10px', backgroundColor: '#f9f9f9', cursor: 'pointer', borderRadius: '5px' }}>
            <strong>{p.title}</strong> - <span style={{color: 'green'}}>{p.difficulty}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default ProblemList;