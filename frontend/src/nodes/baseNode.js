// baseNode.js
import { Handle, Position } from 'reactflow';

export const BaseNode = ({ id, title, inputs = [], outputs = [], children }) => {
  return (
    <div style={{
      width: 200,
      minHeight: 80,
      border: '1px solid black',
      borderRadius: 8,
      backgroundColor: 'white',
      padding: 10,
    }}>
      {/* Input Handles */}
      {inputs.map((input, index) => (
        <Handle
          key={input.id}
          type="target"
          position={Position.Left}
          id={`${id}-${input.id}`}
          style={{ top: `${((index + 1) / (inputs.length + 1)) * 100}%` }}
        />
      ))}

      {/* Title */}
      <div style={{ fontWeight: 'bold', marginBottom: 8 }}>
        <span>{title}</span>
      </div>

      {/* Content */}
      {children}

      {/* Output Handles */}
      {outputs.map((output, index) => (
        <Handle
          key={output.id}
          type="source"
          position={Position.Right}
          id={`${id}-${output.id}`}
          style={{ top: `${((index + 1) / (outputs.length + 1)) * 100}%` }}
        />
      ))}
    </div>
  );
};