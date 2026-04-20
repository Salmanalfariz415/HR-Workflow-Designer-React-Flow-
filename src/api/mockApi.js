const automationActions = [
  { id: 'send_email', label: 'Send Email Notification', params: ['recipient', 'template'] },
  { id: 'update_record', label: 'Update HR Record', params: ['field', 'value'] },
  { id: 'generate_report', label: 'Generate Report', params: ['reportType', 'format'] },
  { id: 'assign_training', label: 'Assign Training Module', params: ['module', 'deadline'] },
  { id: 'background_check', label: 'Run Background Check', params: ['provider', 'level'] },
  { id: 'sync_payroll', label: 'Sync Payroll System', params: ['system', 'period'] },
];

export const getAutomations = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ data: automationActions });
    }, 400);
  });
};

export const postSimulate = (workflow) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const steps = [];
      const nodeMap = {};
      workflow.nodes.forEach((n) => {
        nodeMap[n.id] = n;
      });

      const adjacency = {};
      workflow.edges.forEach((e) => {
        if (!adjacency[e.source]) adjacency[e.source] = [];
        adjacency[e.source].push(e.target);
      });

      const startNodes = workflow.nodes.filter((n) => n.data.nodeType === 'start');
      if (startNodes.length === 0) {
        resolve({
          success: false,
          steps: [],
          error: 'No start node found in workflow',
        });
        return;
      }

      const visited = new Set();
      const queue = [...startNodes.map((n) => n.id)];

      let stepIndex = 1;
      while (queue.length > 0) {
        const currentId = queue.shift();
        if (visited.has(currentId)) continue;
        visited.add(currentId);

        const node = nodeMap[currentId];
        if (!node) continue;

        const nodeType = node.data.nodeType;
        let status = 'completed';
        let detail = '';

        switch (nodeType) {
          case 'start':
            detail = `Workflow initiated: ${node.data.title || 'Untitled'}`;
            break;
          case 'task':
            detail = `Task "${node.data.title || 'Untitled'}" assigned to ${node.data.assignee || 'unassigned'}`;
            break;
          case 'approval':
            status = Math.random() > 0.3 ? 'approved' : 'rejected';
            detail = `Approval by ${node.data.approverRole || 'reviewer'}: ${status}`;
            break;
          case 'automated':
            detail = `Executed action: ${node.data.actionId || 'none'}`;
            break;
          case 'end':
            detail = `Workflow ended: ${node.data.message || 'Complete'}`;
            break;
          default:
            detail = `Processed node: ${node.data.title || currentId}`;
        }

        steps.push({
          step: stepIndex++,
          nodeId: currentId,
          nodeType,
          title: node.data.title || 'Untitled',
          status,
          detail,
          timestamp: new Date(Date.now() + stepIndex * 1000).toISOString(),
        });

        const neighbors = adjacency[currentId] || [];
        neighbors.forEach((nId) => {
          if (!visited.has(nId)) queue.push(nId);
        });
      }

      resolve({ success: true, steps });
    }, 800);
  });
};
