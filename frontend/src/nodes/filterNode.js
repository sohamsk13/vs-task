// filterNode.js

import { useState } from 'react';
import { useStore } from '../store';
import { BaseNode, inputStyle, labelStyle } from './BaseNode';

export const FilterNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || '');
  const updateNodeField = useStore((s) => s.updateNodeField);

  return (
    <BaseNode
      id={id}
      type="filter"
      title="Filter"
      inputs={[{ id: `${id}-input`, label: 'input' }]}
      outputs={[
        { id: `${id}-pass`, label: 'pass' },
        { id: `${id}-fail`, label: 'fail' },
      ]}
    >
      <div>
        <label style={labelStyle}>Condition</label>
        <input
          style={inputStyle}
          type="text"
          placeholder="e.g. value > 10"
          value={condition}
          onChange={(e) => { setCondition(e.target.value); updateNodeField(id, 'condition', e.target.value); }}
        />
      </div>
    </BaseNode>
  );
};
