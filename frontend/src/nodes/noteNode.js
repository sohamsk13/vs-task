// noteNode.js

import { useState } from 'react';
import { useStore } from '../store';
import { BaseNode, labelStyle } from './BaseNode';

export const NoteNode = ({ id, data }) => {
  const [note, setNote] = useState(data?.note || 'Add your notes here...');
  const updateNodeField = useStore((s) => s.updateNodeField);

  return (
    <BaseNode
      id={id}
      type="note"
      title="Note"
      inputs={[]}
      outputs={[]}
      minWidth={200}
    >
      <div>
        <label style={labelStyle}>Content</label>
        <textarea
          style={{
            background: '#2a2d1e',
            border: '1px solid #4a4a2a',
            borderRadius: '6px',
            color: '#e2d96e',
            padding: '6px 8px',
            fontSize: '12px',
            width: '100%',
            boxSizing: 'border-box',
            outline: 'none',
            resize: 'vertical',
            minHeight: '70px',
            lineHeight: '1.5',
            fontFamily: 'inherit',
          }}
          value={note}
          onChange={(e) => { setNote(e.target.value); updateNodeField(id, 'note', e.target.value); }}
        />
      </div>
    </BaseNode>
  );
};
