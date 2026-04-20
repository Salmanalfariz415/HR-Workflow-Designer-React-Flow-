import { useState } from 'react';
import useSimulation from '../../hooks/useSimulation';
import useWorkflowStore from '../../store/workflowStore';

const SimulationPanel = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showJSON, setShowJSON] = useState(false);
  const { runSimulation, isSimulating, simulationResult } = useSimulation();
  const getWorkflowJSON = useWorkflowStore((s) => s.getWorkflowJSON);
  const nodes = useWorkflowStore((s) => s.nodes);

  const workflowJSON = getWorkflowJSON();

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return '#10b981';
      case 'approved': return '#3b82f6';
      case 'rejected': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return '✓';
      case 'approved': return '✓';
      case 'rejected': return '✗';
      default: return '•';
    }
  };

  return (
    <>
      <button
        className="sim-toggle-btn"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? '✕' : '🚀'}
        {!isOpen && <span className="sim-toggle-label">Simulate</span>}
      </button>

      {isOpen && (
        <div className="sim-panel">
          <div className="sim-panel-header">
            <h3>Workflow Simulation</h3>
            <div className="sim-node-count">{nodes.length} nodes</div>
          </div>

          <div className="sim-panel-actions">
            <button
              className="btn-simulate"
              onClick={runSimulation}
              disabled={isSimulating || nodes.length === 0}
            >
              {isSimulating ? (
                <><span className="spinner" /> Running...</>
              ) : (
                '▶ Run Simulation'
              )}
            </button>
            <button
              className="btn-json-toggle"
              onClick={() => setShowJSON(!showJSON)}
            >
              {showJSON ? '📋 Hide JSON' : '{ } View JSON'}
            </button>
          </div>

          {showJSON && (
            <div className="sim-json-block">
              <pre>{JSON.stringify(workflowJSON, null, 2)}</pre>
            </div>
          )}

          {simulationResult && (
            <div className="sim-results">
              <div className="sim-results-header">
                <span className={`sim-status-badge ${simulationResult.success ? 'success' : 'error'}`}>
                  {simulationResult.success ? '✓ Success' : '✗ Failed'}
                </span>
                {simulationResult.steps && (
                  <span className="sim-step-count">{simulationResult.steps.length} steps</span>
                )}
              </div>

              {simulationResult.error && (
                <div className="sim-error">{simulationResult.error}</div>
              )}

              {simulationResult.steps && (
                <div className="sim-steps">
                  {simulationResult.steps.map((step, idx) => (
                    <div key={idx} className="sim-step">
                      <div className="sim-step-indicator">
                        <div
                          className="sim-step-dot"
                          style={{ background: getStatusColor(step.status) }}
                        >
                          {getStatusIcon(step.status)}
                        </div>
                        {idx < simulationResult.steps.length - 1 && (
                          <div className="sim-step-line" />
                        )}
                      </div>
                      <div className="sim-step-content">
                        <div className="sim-step-header">
                          <span className="sim-step-number">Step {step.step}</span>
                          <span
                            className="sim-step-status"
                            style={{ color: getStatusColor(step.status) }}
                          >
                            {step.status}
                          </span>
                        </div>
                        <div className="sim-step-title">{step.title}</div>
                        <div className="sim-step-detail">{step.detail}</div>
                        <div className="sim-step-time">
                          {new Date(step.timestamp).toLocaleTimeString()}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default SimulationPanel;
