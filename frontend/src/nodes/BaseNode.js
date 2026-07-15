// BaseNode.js - Reusable node wrapper

import { Handle, Position } from 'reactflow';

export const nodeThemes = {
  customInput: { header: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', icon: '📥', accent: '#667eea' },
  customOutput: { header: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', icon: '📤', accent: '#f5576c' },
  llm: { header: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', icon: '🤖', accent: '#00f2fe' },
  text: { header: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', icon: '📝', accent: '#43e97b' },
  filter: { header: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)', icon: '🔍', accent: '#fa709a' },
  transform: { header: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)', icon: '⚙️', accent: '#a18cd1' },
  api: { header: 'linear-gradient(135deg, #f7971e 0%, #ffd200 100%)', icon: '🌐', accent: '#f7971e' },
  merge: { header: 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)', icon: '🔀', accent: '#a1c4fd' },
  note: { header: 'linear-gradient(135deg, #ffd89b 0%, #19547b 100%)', icon: '📌', accent: '#ffd89b' },
};

const HANDLE_SPACING = 28;
const HEADER_HEIGHT = 36;

export const BaseNode = ({ id, type, title, inputs = [], outputs = [], children, minWidth = 220 }) => {
  const theme = nodeThemes[type] || nodeThemes.customInput;

  return (
    <div style={{
      minWidth,
      background: '#1e2433',
      border: '1px solid #2d3548',
      borderRadius: '12px',
      boxShadow: '0 4px 24px rgba(0,0,0,0.4)',
      fontFamily: "'Inter', -apple-system, sans-serif",
      position: 'relative',
    }}>
      {/* Input handles */}
      {inputs.map((handle, i) => (
        <Handle
          key={handle.id}
          type="target"
          position={Position.Left}
          id={handle.id}
          title={handle.label}
          style={{
            top: `${HEADER_HEIGHT + 16 + i * HANDLE_SPACING}px`,
            background: theme.accent,
            border: '2px solid #1e2433',
            width: '10px',
            height: '10px',
            left: '-5px',
          }}
        />
      ))}

      {/* Output handles */}
      {outputs.map((handle, i) => (
        <Handle
          key={handle.id}
          type="source"
          position={Position.Right}
          id={handle.id}
          title={handle.label}
          style={{
            top: `${HEADER_HEIGHT + 16 + i * HANDLE_SPACING}px`,
            background: '#43e97b',
            border: '2px solid #1e2433',
            width: '10px',
            height: '10px',
            right: '-5px',
          }}
        />
      ))}

      {/* Header */}
      <div style={{
        background: theme.header,
        borderRadius: '11px 11px 0 0',
        padding: '8px 12px',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        height: `${HEADER_HEIGHT}px`,
      }}>
        <span style={{ fontSize: '14px' }}>{theme.icon}</span>
        <span style={{ color: '#fff', fontWeight: 600, fontSize: '13px', letterSpacing: '0.3px' }}>{title}</span>
      </div>

      {/* Handle labels */}
      {inputs.map((handle, i) => (
        <div key={`lbl-in-${handle.id}`} style={{
          position: 'absolute',
          left: '10px',
          top: `${HEADER_HEIGHT + 9 + i * HANDLE_SPACING}px`,
          color: '#8892a4',
          fontSize: '10px',
          pointerEvents: 'none',
        }}>{handle.label}</div>
      ))}
      {outputs.map((handle, i) => (
        <div key={`lbl-out-${handle.id}`} style={{
          position: 'absolute',
          right: '10px',
          top: `${HEADER_HEIGHT + 9 + i * HANDLE_SPACING}px`,
          color: '#8892a4',
          fontSize: '10px',
          pointerEvents: 'none',
        }}>{handle.label}</div>
      ))}

      {/* Body */}
      <div style={{
        padding: '10px 12px 12px',
        marginTop: `${Math.max(inputs.length, outputs.length) * HANDLE_SPACING}px`,
      }}>
        {children}
      </div>
    </div>
  );
};

export const inputStyle = {
  background: '#252d3d',
  border: '1px solid #3a4358',
  borderRadius: '6px',
  color: '#e2e8f0',
  padding: '5px 8px',
  fontSize: '12px',
  width: '100%',
  boxSizing: 'border-box',
  outline: 'none',
  fontFamily: "'Inter', sans-serif",
};

export const labelStyle = {
  color: '#8892a4',
  fontSize: '11px',
  marginBottom: '3px',
  display: 'block',
};
