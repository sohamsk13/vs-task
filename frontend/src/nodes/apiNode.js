// apiNode.js

import { useState } from 'react';
import { useStore } from '../store';
import { BaseNode, inputStyle, labelStyle } from './BaseNode';

export const APINode = ({ id, data }) => {
  const [method, setMethod] = useState(data?.method || 'GET');
  const [url, setUrl] = useState(data?.url || '');
  const updateNodeField = useStore((s) => s.updateNodeField);

  return (
    <BaseNode
      id={id}
      type="api"
      title="API Request"
      inputs={[
        { id: `${id}-body`, label: 'body' },
        { id: `${id}-headers`, label: 'headers' },
      ]}
      outputs={[
        { id: `${id}-response`, label: 'response' },
        { id: `${id}-status`, label: 'status' },
      ]}
    >
      <div style={{ marginBottom: '8px' }}>
        <label style={labelStyle}>Method</label>
        <select
          style={{ ...inputStyle, cursor: 'pointer' }}
          value={method}
          onChange={(e) => { setMethod(e.target.value); updateNodeField(id, 'method', e.target.value); }}
        >
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
          <option value="PATCH">PATCH</option>
        </select>
      </div>
      <div>
        <label style={labelStyle}>URL</label>
        <input
          style={inputStyle}
          type="text"
          placeholder="https://api.example.com/endpoint"
          value={url}
          onChange={(e) => { setUrl(e.target.value); updateNodeField(id, 'url', e.target.value); }}
        />
      </div>
    </BaseNode>
  );
};
