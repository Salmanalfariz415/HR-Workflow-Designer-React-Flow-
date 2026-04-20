export const NODE_TYPES_CONFIG = [
  { type: 'start', label: 'Start Node', icon: '▶', color: '#10b981' },
  { type: 'task', label: 'Task Node', icon: '📋', color: '#3b82f6' },
  { type: 'approval', label: 'Approval Node', icon: '✅', color: '#f59e0b' },
  { type: 'automated', label: 'Automated Step', icon: '⚡', color: '#8b5cf6' },
  { type: 'end', label: 'End Node', icon: '⏹', color: '#ef4444' },
];

export const getNodeColor = (nodeType) => {
  const config = NODE_TYPES_CONFIG.find((c) => c.type === nodeType);
  return config ? config.color : '#6b7280';
};

export const getNodeIcon = (nodeType) => {
  const config = NODE_TYPES_CONFIG.find((c) => c.type === nodeType);
  return config ? config.icon : '⬜';
};
