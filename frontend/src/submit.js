// submit.js

import { useState } from 'react';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

const selector = (s) => ({ nodes: s.nodes, edges: s.edges });

export const SubmitButton = () => {
  const { nodes, edges } = useStore(selector, shallow);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async () => {
    setLoading(true);
    setResult(null);
    setError(null);
    try {
      const formData = new FormData();
      formData.append('nodes', JSON.stringify(nodes));
      formData.append('edges', JSON.stringify(edges));

      const res = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      const data = await res.json();
      setResult(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '16px',
      background: '#141824',
      borderTop: '1px solid #2d3548',
      gap: '12px',
    }}>
      <button
        onClick={handleSubmit}
        disabled={loading}
        style={{
          background: loading ? '#2d3548' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: '#fff',
          border: 'none',
          borderRadius: '8px',
          padding: '10px 32px',
          fontSize: '14px',
          fontWeight: 600,
          cursor: loading ? 'not-allowed' : 'pointer',
          fontFamily: "'Inter', sans-serif",
          letterSpacing: '0.3px',
          transition: 'opacity 0.15s',
          opacity: loading ? 0.7 : 1,
        }}
      >
        {loading ? 'Analyzing...' : '⚡ Submit Pipeline'}
      </button>

      {error && (
        <div style={{
          background: '#2d1e1e',
          border: '1px solid #f5576c',
          borderRadius: '8px',
          padding: '10px 16px',
          color: '#f5576c',
          fontSize: '13px',
          fontFamily: "'Inter', sans-serif",
        }}>
          ❌ {error}
        </div>
      )}

      {result && (
        <div style={{
          background: '#1e2433',
          border: '1px solid #2d3548',
          borderRadius: '10px',
          padding: '14px 20px',
          display: 'flex',
          gap: '24px',
          fontFamily: "'Inter', sans-serif",
          alignItems: 'center',
        }}>
          <Stat label="Nodes" value={result.num_nodes} color="#667eea" />
          <Divider />
          <Stat label="Edges" value={result.num_edges} color="#43e97b" />
          <Divider />
          <Stat
            label="Is DAG"
            value={result.is_dag ? 'Yes ✓' : 'No ✗'}
            color={result.is_dag ? '#43e97b' : '#f5576c'}
          />
        </div>
      )}
    </div>
  );
};

const Stat = ({ label, value, color }) => (
  <div style={{ textAlign: 'center' }}>
    <div style={{ color, fontSize: '22px', fontWeight: 700 }}>{value}</div>
    <div style={{ color: '#8892a4', fontSize: '11px', marginTop: '2px' }}>{label}</div>
  </div>
);

const Divider = () => (
  <div style={{ width: '1px', height: '36px', background: '#2d3548' }} />
);
