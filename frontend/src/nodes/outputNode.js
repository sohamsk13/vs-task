// outputNode.js

import { useState } from 'react';
import { useStore } from '../store';
import { BaseNode, inputStyle, labelStyle } from './BaseNode';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data.outputType || 'Text');
  const updateNodeField = useStore((s) => s.updateNodeField);

  return (
    <BaseNode
      id={id}
      type="customOutput"
      title="Output"
      inputs={[{ id: `${id}-value`, label: 'value' }]}
    >
      <div style={{ marginBottom: '8px' }}>
        <label style={labelStyle}>Name</label>
        <input
          style={inputStyle}
          type="text"
          value={currName}
          onChange={(e) => { setCurrName(e.target.value); updateNodeField(id, 'outputName', e.target.value); }}
        />
      </div>
      <div>
        <label style={labelStyle}>Type</label>
        <select
          style={{ ...inputStyle, cursor: 'pointer' }}
          value={outputType}
          onChange={(e) => { setOutputType(e.target.value); updateNodeField(id, 'outputType', e.target.value); }}
        >
          <option value="Text">Text</option>
          <option value="Image">Image</option>
          <option value="File">File</option>
        </select>
      </div>
    </BaseNode>
  );
};
