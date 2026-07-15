// mergeNode.js

import { useState } from 'react';
import { useStore } from '../store';
import { BaseNode, inputStyle, labelStyle } from './BaseNode';

export const MergeNode = ({ id, data }) => {
  const [strategy, setStrategy] = useState(data?.strategy || 'concat');
  const [separator, setSeparator] = useState(data?.separator || ' ');
  const updateNodeField = useStore((s) => s.updateNodeField);

  return (
    <BaseNode
      id={id}
      type="merge"
      title="Merge"
      inputs={[
        { id: `${id}-input1`, label: 'input 1' },
        { id: `${id}-input2`, label: 'input 2' },
        { id: `${id}-input3`, label: 'input 3' },
      ]}
      outputs={[{ id: `${id}-output`, label: 'merged' }]}
    >
      <div style={{ marginBottom: '8px' }}>
        <label style={labelStyle}>Strategy</label>
        <select
          style={{ ...inputStyle, cursor: 'pointer' }}
          value={strategy}
          onChange={(e) => { setStrategy(e.target.value); updateNodeField(id, 'strategy', e.target.value); }}
        >
          <option value="concat">Concatenate</option>
          <option value="array">Array</option>
          <option value="object">Object</option>
          <option value="template">Template</option>
        </select>
      </div>
      {strategy === 'concat' && (
        <div>
          <label style={labelStyle}>Separator</label>
          <input
            style={inputStyle}
            type="text"
            value={separator}
            onChange={(e) => { setSeparator(e.target.value); updateNodeField(id, 'separator', e.target.value); }}
          />
        </div>
      )}
    </BaseNode>
  );
};
