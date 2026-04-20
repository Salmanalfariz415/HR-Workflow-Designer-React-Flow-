import { memo } from 'react';
import BaseNode from './BaseNode';

const AutomatedNode = memo(({ data }) => (
  <BaseNode data={data} icon="⚡">
    {data.actionId && (
      <div style={{ color: '#94a3b8', fontSize: 11, marginTop: 4 }}>⚙️ {data.actionId}</div>
    )}
  </BaseNode>
));

export default AutomatedNode;
