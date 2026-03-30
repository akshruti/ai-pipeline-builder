// timerNode.js
import { useState } from 'react';
import { BaseNode } from './baseNode';

export const TimerNode = ({ id, data }) => {
  const [delay, setDelay] = useState(data?.delay || 1000);

  return (
    <BaseNode
      id={id}
      title="Timer"
      inputs={[{ id: 'input' }]}
      outputs={[{ id: 'output' }]}
    >
      <div>
        <label>Delay (ms):</label>
        <input
          type="number"
          value={delay}
          onChange={(e) => setDelay(e.target.value)}
          min={0}
        />
      </div>
    </BaseNode>
  );
};