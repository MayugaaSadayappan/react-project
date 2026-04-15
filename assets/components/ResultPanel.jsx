import React from 'react';

function ResultPanel({ result }) {
  return (
    <div className="result-panel" style={{ marginTop: '20px', padding: '15px', backgroundColor: '#1e1e1e', color: '#0f0', borderRadius: '5px' }}>
      <h4>Execution Output:</h4>
      <pre style={{ margin: 0 }}>{result || "Wait for code submission..."}</pre>
    </div>
  );
}
export default ResultPanel;