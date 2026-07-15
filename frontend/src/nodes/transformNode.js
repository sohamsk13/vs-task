// transformNode.js

import { useState } from 'react';
import { useStore } from '../store';
import { BaseNode, inputStyle, labelStyle } from './BaseNode';

export const TransformNode = ({ id, data }) => {
  const [transformType, setTransformType] = useState(data?.transformType || 'uppercase');
  const [customExpr, setCustomExpr] = useState(data?.customExpr || '');
  const updateNodeField = useStore((s) => s.updateNodeField);

  return (
    <BaseNode
      id={id}
      type="transform"
      title="Transform"
      inputs={[{ id: `${id}-input`, label: 'input' }]}
      outputs={[{ id: `${id}-output`, label: 'output' }]}
    >
      <div style={{ marginBottom: '8px' }}>
        <label style={labelStyle}>Operation</label>
        <select
          style={{ ...inputStyle, cursor: 'pointer' }}
          value={transformType}
          onChange={(e) => { setTransformType(e.target.value); updateNodeField(id, 'transformType', e.target.value); }}
        >
          <option value="uppercase">Uppercase</option>
          <option value="lowercase">Lowercase</option>
          <option value="trim">Trim</option>
          <option value="parse_json">Parse JSON</option>
          <option value="stringify">Stringify</option>
          <option value="custom">Custom</option>
        </select>
      </div>
      {transformType === 'custom' && (
        <div>
          <label style={labelStyle}>Expression</label>
          <input
            style={inputStyle}
            type="text"
            placeholder="e.g. x.split(',')"
            value={customExpr}
            onChange={(e) => { setCustomExpr(e.target.value); updateNodeField(id, 'customExpr', e.target.value); }}
          />
        </div>
      )}
    </BaseNode>
  );
};
