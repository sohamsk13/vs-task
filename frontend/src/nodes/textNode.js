// textNode.js

import { useState, useEffect, useRef, useCallback } from 'react';
import { Handle, Position } from 'reactflow';
import { useStore } from '../store';
import { inputStyle, labelStyle } from './BaseNode';

const HEADER_HEIGHT = 36;
const BODY_PADDING_TOP = 10;
const LABEL_HEIGHT = 18;
const TEXTAREA_TOP = HEADER_HEIGHT + BODY_PADDING_TOP + LABEL_HEIGHT;

const extractVariables = (text) => {
  const matches = text.match(/\{\{([a-zA-Z_][a-zA-Z0-9_]*)\}\}/g) || [];
  return [...new Set(matches.map((m) => m.slice(2, -2)))];
};

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState(() => extractVariables(data?.text || '{{input}}'));
  const textareaRef = useRef(null);
  const updateNodeField = useStore((s) => s.updateNodeField);

  useEffect(() => {
    setVariables(extractVariables(currText));
  }, [currText]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [currText]);

  const handleChange = useCallback((e) => {
    setCurrText(e.target.value);
    updateNodeField(id, 'text', e.target.value);
  }, [id, updateNodeField]);

  return (
    <div style={{
      width: 240,
      background: '#1e2433',
      border: '1px solid #2d3548',
      borderRadius: '12px',
      boxShadow: '0 4px 24px rgba(0,0,0,0.4)',
      fontFamily: "'Inter', -apple-system, sans-serif",
      position: 'relative',
    }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        borderRadius: '11px 11px 0 0',
        padding: '8px 12px',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        height: `${HEADER_HEIGHT}px`,
      }}>
        <span style={{ fontSize: '14px' }}>📝</span>
        <span style={{ color: '#fff', fontWeight: 600, fontSize: '13px' }}>Text</span>
      </div>

      {/* Body */}
      <div style={{ padding: '10px 12px 12px' }}>
        <label style={labelStyle}>Text</label>
        <textarea
          ref={textareaRef}
          style={{
            ...inputStyle,
            resize: 'none',
            minHeight: '60px',
            lineHeight: '1.5',
            overflow: 'hidden',
          }}
          value={currText}
          onChange={handleChange}
          rows={1}
        />

        {variables.length > 0 && (
          <div style={{ marginTop: '6px', display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
            {variables.map((v) => (
              <span key={v} style={{
                background: '#252d3d',
                border: '1px solid #667eea',
                borderRadius: '4px',
                color: '#667eea',
                fontSize: '10px',
                padding: '1px 6px',
              }}>{`{{${v}}}`}</span>
            ))}
          </div>
        )}

        {/* Output */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', marginTop: '8px' }}>
          <span style={{ color: '#8892a4', fontSize: '11px', marginRight: '8px' }}>output</span>
        </div>
      </div>

      {/* Variable input handles - left side */}
      {variables.map((v, i) => (
        <Handle
          key={v}
          type="target"
          position={Position.Left}
          id={`${id}-${v}`}
          style={{
            top: `${TEXTAREA_TOP + 10 + i * 22}px`,
            background: '#667eea',
            border: '2px solid #1e2433',
            width: '10px',
            height: '10px',
            left: '-5px',
          }}
          title={v}
        />
      ))}

      {/* Output handle - right side */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        style={{
          background: '#43e97b',
          border: '2px solid #1e2433',
          width: '10px',
          height: '10px',
          right: '-5px',
          bottom: '20px',
          top: 'auto',
        }}
      />
    </div>
  );
};
