// toolbar.js

import { DraggableNode } from './draggableNode';

const nodes = [
  { type: 'customInput', label: 'Input', color: '#667eea' },
  { type: 'customOutput', label: 'Output', color: '#f5576c' },
  { type: 'llm', label: 'LLM', color: '#00f2fe' },
  { type: 'text', label: 'Text', color: '#43e97b' },
  { type: 'filter', label: 'Filter', color: '#fa709a' },
  { type: 'transform', label: 'Transform', color: '#a18cd1' },
  { type: 'api', label: 'API', color: '#fcb69f' },
  { type: 'merge', label: 'Merge', color: '#a1c4fd' },
  { type: 'note', label: 'Note', color: '#ffd89b' },
];

export const PipelineToolbar = () => (
  <div style={{
    padding: '12px 16px',
    background: '#141824',
    borderBottom: '1px solid #2d3548',
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  }}>
    <span style={{
      color: '#667eea',
      fontWeight: 700,
      fontSize: '16px',
      fontFamily: "'Inter', sans-serif",
      letterSpacing: '-0.3px',
      whiteSpace: 'nowrap',
    }}>
      ⚡ Pipeline Builder
    </span>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
      {nodes.map((n) => (
        <DraggableNode key={n.type} type={n.type} label={n.label} color={n.color} />
      ))}
    </div>
  </div>
);
