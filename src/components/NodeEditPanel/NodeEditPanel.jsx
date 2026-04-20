import useWorkflowStore from '../../store/workflowStore';
import useAutomations from '../../hooks/useAutomations';
import { getNodeColor, getNodeIcon } from '../../utils/nodeConfig';

const NodeEditPanel = () => {
  const selectedNodeId = useWorkflowStore((s) => s.selectedNodeId);
  const nodes = useWorkflowStore((s) => s.nodes);
  const updateNodeData = useWorkflowStore((s) => s.updateNodeData);
  const deleteNode = useWorkflowStore((s) => s.deleteNode);
  const clearSelection = useWorkflowStore((s) => s.clearSelection);
  const { automations } = useAutomations();

  const node = nodes.find((n) => n.id === selectedNodeId);
  if (!node) return null;

  const { data } = node;
  const color = getNodeColor(data.nodeType);
  const icon = getNodeIcon(data.nodeType);

  const handleChange = (field, value) => {
    updateNodeData(node.id, { [field]: value });
  };

  const renderFields = () => {
    switch (data.nodeType) {
      case 'start':
        return (
          <>
            <FieldGroup label="Title">
              <input
                className="panel-input"
                value={data.title || ''}
                onChange={(e) => handleChange('title', e.target.value)}
              />
            </FieldGroup>
            <FieldGroup label="Metadata">
              <textarea
                className="panel-textarea"
                value={data.metadata || ''}
                onChange={(e) => handleChange('metadata', e.target.value)}
                rows={3}
              />
            </FieldGroup>
          </>
        );

      case 'task':
        return (
          <>
            <FieldGroup label="Title">
              <input
                className="panel-input"
                value={data.title || ''}
                onChange={(e) => handleChange('title', e.target.value)}
              />
            </FieldGroup>
            <FieldGroup label="Description">
              <textarea
                className="panel-textarea"
                value={data.description || ''}
                onChange={(e) => handleChange('description', e.target.value)}
                rows={3}
              />
            </FieldGroup>
            <FieldGroup label="Assignee">
              <input
                className="panel-input"
                value={data.assignee || ''}
                onChange={(e) => handleChange('assignee', e.target.value)}
                placeholder="e.g., HR Manager"
              />
            </FieldGroup>
            <FieldGroup label="Due Date">
              <input
                className="panel-input"
                type="date"
                value={data.dueDate || ''}
                onChange={(e) => handleChange('dueDate', e.target.value)}
              />
            </FieldGroup>
          </>
        );

      case 'approval':
        return (
          <>
            <FieldGroup label="Title">
              <input
                className="panel-input"
                value={data.title || ''}
                onChange={(e) => handleChange('title', e.target.value)}
              />
            </FieldGroup>
            <FieldGroup label="Approver Role">
              <input
                className="panel-input"
                value={data.approverRole || ''}
                onChange={(e) => handleChange('approverRole', e.target.value)}
                placeholder="e.g., Department Head"
              />
            </FieldGroup>
            <FieldGroup label="Threshold">
              <input
                className="panel-input"
                type="number"
                min={1}
                value={data.threshold || 1}
                onChange={(e) => handleChange('threshold', parseInt(e.target.value) || 1)}
              />
            </FieldGroup>
          </>
        );

      case 'automated':
        return (
          <>
            <FieldGroup label="Title">
              <input
                className="panel-input"
                value={data.title || ''}
                onChange={(e) => handleChange('title', e.target.value)}
              />
            </FieldGroup>
            <FieldGroup label="Action">
              <select
                className="panel-select"
                value={data.actionId || ''}
                onChange={(e) => handleChange('actionId', e.target.value)}
              >
                <option value="">Select an action...</option>
                {automations.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.label}
                  </option>
                ))}
              </select>
            </FieldGroup>
            {data.actionId && (
              <FieldGroup label="Parameters (JSON)">
                <textarea
                  className="panel-textarea"
                  value={
                    typeof data.parameters === 'object'
                      ? JSON.stringify(data.parameters, null, 2)
                      : data.parameters || '{}'
                  }
                  onChange={(e) => {
                    try {
                      handleChange('parameters', JSON.parse(e.target.value));
                    } catch {
                      handleChange('parameters', e.target.value);
                    }
                  }}
                  rows={4}
                />
              </FieldGroup>
            )}
          </>
        );

      case 'end':
        return (
          <>
            <FieldGroup label="Title">
              <input
                className="panel-input"
                value={data.title || ''}
                onChange={(e) => handleChange('title', e.target.value)}
              />
            </FieldGroup>
            <FieldGroup label="Message">
              <textarea
                className="panel-textarea"
                value={data.message || ''}
                onChange={(e) => handleChange('message', e.target.value)}
                rows={3}
                placeholder="End message..."
              />
            </FieldGroup>
            <FieldGroup label="Summary Flag">
              <label className="panel-checkbox-label">
                <input
                  type="checkbox"
                  checked={data.summaryFlag || false}
                  onChange={(e) => handleChange('summaryFlag', e.target.checked)}
                />
                <span>Generate summary on completion</span>
              </label>
            </FieldGroup>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div className="edit-panel">
      <div className="edit-panel-header" style={{ borderColor: color }}>
        <div className="edit-panel-title-row">
          <span className="edit-panel-icon">{icon}</span>
          <div>
            <div className="edit-panel-type" style={{ color }}>{data.nodeType} node</div>
            <div className="edit-panel-id">ID: {node.id.slice(0, 8)}...</div>
          </div>
        </div>
        <button className="edit-panel-close" onClick={clearSelection}>✕</button>
      </div>

      <div className="edit-panel-body">
        {renderFields()}
      </div>

      <div className="edit-panel-footer">
        <button
          className="btn-delete"
          onClick={() => deleteNode(node.id)}
        >
          🗑 Delete Node
        </button>
      </div>
    </div>
  );
};

const FieldGroup = ({ label, children }) => (
  <div className="field-group">
    <label className="field-label">{label}</label>
    {children}
  </div>
);

export default NodeEditPanel;
