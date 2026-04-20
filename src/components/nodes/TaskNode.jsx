import { memo } from 'react';
import BaseNode from './BaseNode';

const TaskNode = memo(({ data }) => (
  <BaseNode data={data} icon="📋">
    {data.assignee && (
      <div style={{ color: '#94a3b8', fontSize: 11, marginTop: 4 }}>👤 {data.assignee}</div>
    )}
    {data.dueDate && (
      <div style={{ color: '#94a3b8', fontSize: 11, marginTop: 2 }}>📅 {data.dueDate}</div>
    )}
  </BaseNode>
));

export default TaskNode;
