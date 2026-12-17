
import React, { useState } from 'react';
import './ProblemList.css';

function ProblemList({ onSelectProblem }) {
  const [selectedId, setSelectedId] = useState(null);
  const [search, setSearch] = useState('');
  const [difficulty, setDifficulty] = useState('All');

  const problems = [
    { id: 1, title: 'Two Sum', difficulty: 'Easy', description: 'Find two numbers that add up to a target.' },
    { id: 2, title: 'Reverse String', difficulty: 'Easy', description: 'Reverse the given string.' },
    { id: 3, title: 'Palindrome Check', difficulty: 'Medium', description: 'Check whether a string is a palindrome.' },
    { id: 4, title: 'Find Maximum Number', difficulty: 'Easy', description: 'Find the largest number in an array.' },
    { id: 5, title: 'Binary Search', difficulty: 'Medium', description: 'Search for a target in a sorted array.' },
    { id: 6, title: 'Merge Sort', difficulty: 'Hard', description: 'Sort an array using merge sort.' },
    { id: 7, title: 'Valid Parentheses', difficulty: 'Medium', description: 'Check whether brackets are valid.' },
    { id: 8, title: 'Array Rotation', difficulty: 'Easy', description: 'Rotate array elements.' },
    { id: 9, title: 'Longest Substring', difficulty: 'Hard', description: 'Find the longest substring without repeating characters.' }
  ];

  const filteredProblems = problems.filter((problem) => {
    const matchesSearch = problem.title
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    const matchesDifficulty =
      difficulty === 'All' || problem.difficulty === difficulty;

    return matchesSearch && matchesDifficulty;
  });

  const handleSelect = (problem) => {
    setSelectedId(problem.id);
    onSelectProblem(problem);
  };

  return (
    <div className="problem-list">

      <div className="problem-header">
        <div>
          <h3>Practice Problems</h3>
          <p>Choose a challenge and improve your coding skills.</p>
        </div>

        <span className="problem-count">
          {filteredProblems.length} Problems
        </span>
      </div>

      <div className="problem-controls">
        <input
          type="text"
          className="problem-search"
          placeholder="Search problems..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="difficulty-filter"
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
        >
          <option value="All">All Difficulties</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
      </div>

      <div className="problem-items">
        {filteredProblems.length > 0 ? (
          filteredProblems.map((problem) => (
            <div
              key={problem.id}
              className={`problem-card ${
                selectedId === problem.id ? 'selected' : ''
              }`}
              onClick={() => handleSelect(problem)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleSelect(problem);
                }
              }}
            >
              <div className="problem-info">
                <span className="problem-number">
                  Problem #{problem.id}
                </span>

                <strong>{problem.title}</strong>

                <p>{problem.description}</p>
              </div>

              <span className={`difficulty ${problem.difficulty.toLowerCase()}`}>
                {problem.difficulty}
              </span>
            </div>
          ))
        ) : (
          <div className="no-problems">
            <h3>No problems found!</h3>
            <p>Try another search or difficulty.</p>
          </div>
        )}
      </div>

    </div>
  );
}

export default ProblemList;
