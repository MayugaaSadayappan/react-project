import React from 'react';
import Editor from '@monaco-editor/react';

function CodeEditor({ code, setCode }) {
  return (
    <div className="editor-container" style={{ flex: 2, padding: '20px' }}>
      <h3>Code Editor</h3>
      <div style={{ border: '2px solid #333', borderRadius: '8px', overflow: 'hidden' }}>
        <Editor
          height="400px"
          defaultLanguage="javascript"
          theme="vs-dark"
          value={code}
          onChange={(value) => setCode(value)}
        />
      </div>
    </div>
  );
}
export default CodeEditor;