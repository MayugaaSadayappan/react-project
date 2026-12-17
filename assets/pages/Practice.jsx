
import React, { useState } from 'react';
import ProblemList from '../components/ProblemList';
import CodeEditor from '../components/CodeEditor';
import ResultPanel from '../components/ResultPanel';

const problemDetails = {
  1: {
    description:
      'Find two numbers in an array whose sum equals the target. Return their indexes.',
    example:
      'Input: [2, 7, 11, 15], Target: 9\nOutput: [0, 1]',
    starterCode: `function solution(nums, target) {
  // Write your code here
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        return [i, j];
      }
    }
  }
  return [];
}`,
    testCases: [
      { input: [[2, 7, 11, 15], 9], expected: [0, 1] },
      { input: [[3, 2, 4], 6], expected: [1, 2] },
      { input: [[3, 3], 6], expected: [0, 1] }
    ]
  },

  2: {
    description: 'Write a program to reverse a given string.',
    example: 'Input: hello\nOutput: olleh',
    starterCode: `function solution(str) {
  // Write your code here
  return str.split('').reverse().join('');
}`,
    testCases: [
      { input: ['hello'], expected: 'olleh' },
      { input: ['world'], expected: 'dlrow' },
      { input: ['code'], expected: 'edoc' }
    ]
  },

  3: {
    description: 'Check whether the given string is a palindrome.',
    example: 'Input: madam\nOutput: true',
    starterCode: `function solution(str) {
  // Write your code here
  return str === str.split('').reverse().join('');
}`,
    testCases: [
      { input: ['madam'], expected: true },
      { input: ['hello'], expected: false },
      { input: ['level'], expected: true }
    ]
  },

  4: {
    description: 'Find and return the largest number in an array.',
    example: 'Input: [10, 25, 5, 40, 15]\nOutput: 40',
    starterCode: `function solution(nums) {
  // Write your code here
  return Math.max(...nums);
}`,
    testCases: [
      { input: [[10, 25, 5, 40, 15]], expected: 40 },
      { input: [[-5, -2, -10]], expected: -2 },
      { input: [[100, 200, 300]], expected: 300 }
    ]
  },

  5: {
    description:
      'Search for a target number in a sorted array using binary search. Return its index, or -1 if not found.',
    example: 'Input: [1, 3, 5, 7, 9], Target: 5\nOutput: 2',
    starterCode: `function solution(nums, target) {
  // Write your code here
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);

    if (nums[mid] === target) {
      return mid;
    }

    if (nums[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1;
}`,
    testCases: [
      { input: [[1, 3, 5, 7, 9], 5], expected: 2 },
      { input: [[2, 4, 6, 8, 10], 10], expected: 4 },
      { input: [[1, 3, 5, 7], 4], expected: -1 }
    ]
  },

  6: {
    description:
      'Sort the given array in ascending order using the merge sort algorithm.',
    example: 'Input: [8, 3, 5, 1]\nOutput: [1, 3, 5, 8]',
    starterCode: `function solution(nums) {
  // Write your code here
  if (nums.length <= 1) return nums;

  const mid = Math.floor(nums.length / 2);

  const left = solution(nums.slice(0, mid));
  const right = solution(nums.slice(mid));

  return merge(left, right);
}

function merge(left, right) {
  const result = [];

  while (left.length && right.length) {
    if (left[0] <= right[0]) {
      result.push(left.shift());
    } else {
      result.push(right.shift());
    }
  }

  return [...result, ...left, ...right];
}`,
    testCases: [
      { input: [[8, 3, 5, 1]], expected: [1, 3, 5, 8] },
      { input: [[10, 2, 7, 4]], expected: [2, 4, 7, 10] },
      { input: [[5, 1, 3]], expected: [1, 3, 5] }
    ]
  },

  7: {
    description:
      'Check whether the brackets in a string are valid and correctly closed.',
    example: 'Input: "{[()]}"\nOutput: true',
    starterCode: `function solution(str) {
  // Write your code here
  const stack = [];
  const pairs = {
    ')': '(',
    '}': '{',
    ']': '['
  };

  for (const char of str) {
    if (char === '(' || char === '{' || char === '[') {
      stack.push(char);
    } else {
      if (stack.pop() !== pairs[char]) {
        return false;
      }
    }
  }

  return stack.length === 0;
}`,
    testCases: [
      { input: ['{[()]}'], expected: true },
      { input: ['([)]'], expected: false },
      { input: ['((()))'], expected: true }
    ]
  },

  8: {
    description:
      'Rotate the elements of an array to the right by k positions.',
    example: 'Input: [1, 2, 3, 4, 5], k: 2\nOutput: [4, 5, 1, 2, 3]',
    starterCode: `function solution(nums, k) {
  // Write your code here
  if (nums.length === 0) return [];

  k = k % nums.length;

  return [
    ...nums.slice(-k),
    ...nums.slice(0, nums.length - k)
  ];
}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5], 2], expected: [4, 5, 1, 2, 3] },
      { input: [[1, 2, 3], 1], expected: [3, 1, 2] },
      { input: [[1, 2, 3, 4], 4], expected: [1, 2, 3, 4] }
    ]
  },

  9: {
    description:
      'Find the length of the longest substring without repeating characters.',
    example: 'Input: "abcabcbb"\nOutput: 3',
    starterCode: `function solution(str) {
  // Write your code here
  let seen = new Set();
  let left = 0;
  let maxLength = 0;

  for (let right = 0; right < str.length; right++) {
    while (seen.has(str[right])) {
      seen.delete(str[left]);
      left++;
    }

    seen.add(str[right]);

    maxLength = Math.max(
      maxLength,
      right - left + 1
    );
  }

  return maxLength;
}`,
    testCases: [
      { input: ['abcabcbb'], expected: 3 },
      { input: ['bbbbb'], expected: 1 },
      { input: ['pwwkew'], expected: 3 }
    ]
  }
};

// Execute the selected solution with the supplied test input.
function runSolution(code, input) {
  const execute = new Function(
    'input',
    `${code}\nreturn solution(...input);`
  );

  return execute(input);
}

function formatValue(value) {
  return JSON.stringify(value);
}

export default function Practice({ onProgressUpdate }) {
  const [code, setCode] = useState(
    '// Select a problem to start coding'
  );

  const [result, setResult] = useState('');
  const [status, setStatus] = useState('');
  const [selectedProblem, setSelectedProblem] = useState(null);
  const [testResults, setTestResults] = useState([]);
  const [score, setScore] = useState(null);

  const handleSelectProblem = (problem) => {
    setSelectedProblem(problem);

    const details = problemDetails[problem.id];

    setCode(details.starterCode);
    setResult('');
    setStatus('');
    setTestResults([]);
    setScore(null);
  };

  const handleRun = () => {
    if (!selectedProblem) {
      setResult('Please select a problem first.');
      return;
    }

    try {
      const test = problemDetails[selectedProblem.id].testCases[0];

      const output = runSolution(code, test.input);

      setResult(formatValue(output));
      setStatus('Execution Successful');
      setTestResults([]);
      setScore(null);
    } catch (error) {
      setResult('Error: ' + error.message);
      setStatus('Runtime Error');
      setTestResults([]);
      setScore(null);
    }
  };

  const handleSubmit = () => {
    if (!selectedProblem) {
      setResult('Please select a problem first.');
      return;
    }

    const tests = problemDetails[selectedProblem.id].testCases;
    const results = [];

    tests.forEach((test, index) => {
      try {
        const actual = runSolution(code, test.input);

        const passed =
          formatValue(actual) === formatValue(test.expected);

        results.push({
          id: index + 1,
          input: formatValue(test.input),
          expected: formatValue(test.expected),
          actual: formatValue(actual),
          passed
        });
      } catch (error) {
        results.push({
          id: index + 1,
          input: formatValue(test.input),
          expected: formatValue(test.expected),
          actual: 'Error: ' + error.message,
          passed: false
        });
      }
    });

    const passedCount = results.filter(
      test => test.passed
    ).length;

    const totalCount = results.length;

    const percentage = Math.round(
      (passedCount / totalCount) * 100
    );

    const accepted = passedCount === totalCount;

    setTestResults(results);

    setScore({
      passed: passedCount,
      total: totalCount,
      percentage
    });

    setResult(
      `Test Cases Passed: ${passedCount}/${totalCount}\nAcceptance: ${percentage}%`
    );

    setStatus(accepted ? 'Accepted' : 'Wrong Answer');

    if (onProgressUpdate) {
      onProgressUpdate({
        problemId: selectedProblem.id,
        passed: passedCount,
        total: totalCount,
        accepted
      });
    }
  };

  const details = selectedProblem
    ? problemDetails[selectedProblem.id]
    : null;

  return (
    <div className="practice-layout">

      <ProblemList
        onSelectProblem={handleSelectProblem}
      />

      <div className="practice-workspace">

        <h2>
          {selectedProblem
            ? selectedProblem.title
            : 'Select a problem to start'}
        </h2>

        {selectedProblem && (
          <p className="selected-difficulty">
            Difficulty: {selectedProblem.difficulty}
          </p>
        )}

        {details && (
          <div className="problem-description">
            <h3>Problem Description</h3>

            <p>{details.description}</p>

            <h4>Example</h4>

            <pre>{details.example}</pre>
          </div>
        )}

        <CodeEditor
          code={code}
          setCode={setCode}
        />

        <div className="action-buttons">

          <button
            className="run-btn"
            onClick={handleRun}
          >
            ▶ Run Code
          </button>

          <button
            className="submit-btn"
            onClick={handleSubmit}
          >
            Submit Code
          </button>

        </div>

        <ResultPanel result={result} />

        {status && (
          <p className="execution-status">
            Status: {status}
          </p>
        )}

        {score && (
          <div className="score-card">
            <h3>Test Case Summary</h3>

            <p>
              Passed: {score.passed}/{score.total}
            </p>

            <p>
              Acceptance: {score.percentage}%
            </p>
          </div>
        )}

        {testResults.length > 0 && (
          <div className="test-results">

            <h3>Test Case Results</h3>

            {testResults.map(test => (
              <div
                className="test-card"
                key={test.id}
              >
                <strong>
                  Test Case {test.id}
                </strong>

                <span
                  className={
                    test.passed ? 'passed' : 'failed'
                  }
                >
                  {test.passed ? '✓ Passed' : '✗ Failed'}
                </span>

                <p>Input: {test.input}</p>
                <p>Expected: {test.expected}</p>
                <p>Actual: {test.actual}</p>

              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}
