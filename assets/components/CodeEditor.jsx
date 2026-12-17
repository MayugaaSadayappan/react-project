
import React from 'react';
import Editor from '@monaco-editor/react';

function CodeEditor({ code, setCode }) {
  return (
    <div className="editor-container">
      <div className="editor-header">
        <div>
          <h3>Code Editor</h3>
          <span>JavaScript · Solution.js</span>
        </div>

        <span className="editor-status">● Ready</span>
      </div>

      <div className="editor-box">
        <Editor
          height="450px"
          defaultLanguage="javascript"
          theme="vs-dark"
          value={code}
          onChange={(value) => setCode(value || '')}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            lineNumbers: 'on',
            automaticLayout: true,
            scrollBeyondLastLine: false,
            wordWrap: 'on',
            tabSize: 2,
            padding: { top: 15 }
          }}
        />
      </div>
    </div>
  );
}

export default CodeEditor;
