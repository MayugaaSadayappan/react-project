import React, { useState } from 'react';
import axios from 'axios';
import ProblemList from '../components/ProblemList';
import CodeEditor from '../components/CodeEditor';
import ResultPanel from '../components/ResultPanel';

export default function Practice() {
  const [code, setCode] = useState('// Write your solution here\nfunction solve() {\n  console.log("Hello World");\n}');
  const [result, setResult] = useState('');
  const [selectedProblem, setSelectedProblem] = useState(null);

  const handleSubmit = async () => {
    setResult("Processing... Please wait.");
    try {
      // API call scenario mentioned in your SRS
      const response = await axios.post('https://api.example.com/submit', { code });
      setResult(JSON.stringify(response.data, null, 2));
    } catch (error) {
      setResult("Demo Mode: Code execution simulated.\nOutput: Hello World\nStatus: Accepted");
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '80vh' }}>
      <ProblemList onSelectProblem={setSelectedProblem} />
      <div style={{ flex: 3, display: 'flex', flexDirection: 'column', padding: '20px' }}>
        {selectedProblem ? <h2>Solving: {selectedProblem.title}</h2> : <h2>Select a problem to start</h2>}
        <CodeEditor code={code} setCode={setCode} />
        <button 
          onClick={handleSubmit} 
          style={{ padding: '12px', background: '#007bff', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', marginTop: '10px' }}>
          Submit Code
        </button>
        <ResultPanel result={result} />
      </div>
    </div>
  );
}