// filterNode.js
import { useState } from 'react';
import { BaseNode } from './baseNode';

export const FilterNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || '');

  return (
    <BaseNode
      id={id}
      title="Filter"
      inputs={[{ id: 'input' }]}
      outputs={[{ id: 'output' }]}
    >
      <div>
        <label>Condition:</label>
        <input
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
          placeholder="e.g. x > 10"
        />
      </div>
    </BaseNode>
  );
};