import { useState, useEffect } from 'react';
import { BaseNode } from './baseNode';
import { Handle, Position } from 'reactflow';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '');
  const [variables, setVariables] = useState([]);
  const [size, setSize] = useState({ width: 200, height: 80 });

  useEffect(() => {
    // Auto resize
    const lines = currText.split('\n').length;
    const width = Math.max(200, currText.length * 8);
    const height = Math.max(80, lines * 30 + 60);
    setSize({ width, height });

    // Find variables {{ varName }}
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const found = [];
    let match;
    while ((match = regex.exec(currText)) !== null) {
      found.push(match[1]);
    }
    setVariables([...new Set(found)]);
  }, [currText]);

  return (
    <div style={{
      width: size.width,
      minHeight: size.height,
      border: '1px solid black',
      borderRadius: 8,
      backgroundColor: 'white',
      padding: 10,
      position: 'relative',
    }}>
      {/* Variable Handles */}
      {variables.map((variable, index) => (
        <Handle
          key={variable}
          type="target"
          position={Position.Left}
          id={`${id}-${variable}`}
          style={{ top: `${((index + 1) / (variables.length + 1)) * 100}%` }}
        />
      ))}

      <div style={{ fontWeight: 'bold', marginBottom: 8 }}>Text</div>

      <div>
        <label>Text:</label>
        <textarea
          value={currText}
          onChange={(e) => setCurrText(e.target.value)}
          style={{ width: '100%', minHeight: 60 }}
        />
      </div>

      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
      />
    </div>
  );
};