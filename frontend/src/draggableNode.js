// draggableNode.js

export const DraggableNode = ({ type, label, color = '#667eea' }) => {
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', JSON.stringify({ nodeType }));
    event.dataTransfer.effectAllowed = 'move';
    event.target.style.cursor = 'grabbing';
  };

  return (
    <div
      onDragStart={(e) => onDragStart(e, type)}
      onDragEnd={(e) => (e.target.style.cursor = 'grab')}
      draggable
      style={{
        cursor: 'grab',
        padding: '6px 14px',
        borderRadius: '8px',
        background: '#1e2433',
        border: `1px solid ${color}44`,
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        userSelect: 'none',
        transition: 'all 0.15s ease',
        boxShadow: `0 0 0 0 ${color}`,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = color;
        e.currentTarget.style.boxShadow = `0 0 8px ${color}44`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = `${color}44`;
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      <div style={{
        width: '8px',
        height: '8px',
        borderRadius: '50%',
        background: color,
        flexShrink: 0,
      }} />
      <span style={{ color: '#e2e8f0', fontSize: '12px', fontWeight: 500, fontFamily: "'Inter', sans-serif" }}>
        {label}
      </span>
    </div>
  );
};
