// llmNode.js

import { useState } from 'react';
import { useStore } from '../store';
import { BaseNode, inputStyle, labelStyle } from './BaseNode';

export const LLMNode = ({ id, data }) => {
  const [model, setModel] = useState(data?.model || 'gpt-4o');
  const updateNodeField = useStore((s) => s.updateNodeField);

  return (
    <BaseNode
      id={id}
      type="llm"
      title="LLM"
      inputs={[
        { id: `${id}-system`, label: 'system' },
        { id: `${id}-prompt`, label: 'prompt' },
      ]}
      outputs={[{ id: `${id}-response`, label: 'response' }]}
    >
      <div>
        <label style={labelStyle}>Model</label>
        <select
          style={{ ...inputStyle, cursor: 'pointer' }}
          value={model}
          onChange={(e) => { setModel(e.target.value); updateNodeField(id, 'model', e.target.value); }}
        >
          <option value="gpt-4o">GPT-4o</option>
          <option value="gpt-4-turbo">GPT-4 Turbo</option>
          <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
          <option value="claude-3-opus">Claude 3 Opus</option>
          <option value="claude-3-sonnet">Claude 3 Sonnet</option>
        </select>
      </div>
    </BaseNode>
  );
};
