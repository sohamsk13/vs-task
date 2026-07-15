// inputNode.js

import { useState } from 'react';
import { useStore } from '../store';
import { BaseNode, inputStyle, labelStyle } from './BaseNode';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data.inputType || 'Text');
  const updateNodeField = useStore((s) => s.updateNodeField);

  return (
    <BaseNode
      id={id}
      type="customInput"
      title="Input"
      outputs={[{ id: `${id}-value`, label: 'value' }]}
    >
      <div style={{ marginBottom: '8px' }}>
        <label style={labelStyle}>Name</label>
        <input
          style={inputStyle}
          type="text"
          value={currName}
          onChange={(e) => { setCurrName(e.target.value); updateNodeField(id, 'inputName', e.target.value); }}
        />
      </div>
      <div>
        <label style={labelStyle}>Type</label>
        <select
          style={{ ...inputStyle, cursor: 'pointer' }}
          value={inputType}
          onChange={(e) => { setInputType(e.target.value); updateNodeField(id, 'inputType', e.target.value); }}
        >
          <option value="Text">Text</option>
          <option value="File">File</option>
          <option value="Image">Image</option>
        </select>
      </div>
    </BaseNode>
  );
};
