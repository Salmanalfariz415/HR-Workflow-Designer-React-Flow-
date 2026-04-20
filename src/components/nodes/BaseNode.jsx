import { memo } from 'react';
import { Handle, Position } from 'reactflow';
import { getNodeColor } from '../../utils/nodeConfig';

const BaseNode = memo(({ data, icon, children, hasInput = true, hasOutput = true }) => {
  const color = getNodeColor(data.nodeType);

  return (
    <div
      style={{
        background: '#1e1e2e',
        border: `2px solid ${color}`,
        borderRadius: 12,
        padding: '12px 16px',
        minWidth: 180,
        boxShadow: `0 0 15px ${color}33`,
        transition: 'box-shadow 0.2s ease',
      }}
    >
      {hasInput && (
        <Handle
          type="target"
          position={Position.Top}
          style={{
            background: color,
            width: 10,
            height: 10,
            border: '2px solid #1e1e2e',
          }}
        />
      )}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
        <span style={{ fontSize: 18 }}>{icon}</span>
        <span
          style={{
            color: color,
            fontSize: 11,
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }}
        >
          {data.nodeType}
        </span>
      </div>
      <div style={{ color: '#e2e8f0', fontSize: 13, fontWeight: 500 }}>
        {data.title || 'Untitled'}
      </div>
      {children}
      {hasOutput && (
        <Handle
          type="source"
          position={Position.Bottom}
          style={{
            background: color,
            width: 10,
            height: 10,
            border: '2px solid #1e1e2e',
          }}
        />
      )}
    </div>
  );
});

export default BaseNode;
