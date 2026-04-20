import { NODE_TYPES_CONFIG, getNodeColor } from '../../utils/nodeConfig';

const Sidebar = () => {
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">⚡</div>
        <h2>HR Workflow</h2>
        <span className="sidebar-badge">Designer</span>
      </div>

      <div className="sidebar-section">
        <h3 className="sidebar-section-title">Node Palette</h3>
        <p className="sidebar-hint">Drag nodes to the canvas</p>
        <div className="node-palette">
          {NODE_TYPES_CONFIG.map((config) => (
            <div
              key={config.type}
              className="palette-item"
              draggable
              onDragStart={(e) => onDragStart(e, config.type)}
              style={{ '--node-color': config.color }}
            >
              <div className="palette-icon">{config.icon}</div>
              <div className="palette-label">{config.label}</div>
              <div className="palette-drag-hint">⋮⋮</div>
            </div>
          ))}
        </div>
      </div>

      <div className="sidebar-footer">
        <div className="sidebar-footer-text">
          <span className="sidebar-dot" /> Connected
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
