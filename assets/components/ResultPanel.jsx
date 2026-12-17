
import React from 'react';

function ResultPanel({ result }) {
  const isProcessing = result === "Processing... Please wait.";

  return (
    <div className="result-panel">
      <div className="result-header">
        <h3>Console Output</h3>
        <span className="console-status">
          {isProcessing ? 'Running...' : 'Output'}
        </span>
      </div>

      <div className="result-content">
        <pre>
          {result || 'Run your code to see the output here...'}
        </pre>
      </div>
    </div>
  );
}

export default ResultPanel;
