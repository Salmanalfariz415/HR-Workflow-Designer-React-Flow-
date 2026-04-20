import { memo } from 'react';
import BaseNode from './BaseNode';

const ApprovalNode = memo(({ data }) => (
  <BaseNode data={data} icon="✅">
    {data.approverRole && (
      <div style={{ color: '#94a3b8', fontSize: 11, marginTop: 4 }}>🔑 {data.approverRole}</div>
    )}
    {data.threshold > 0 && (
      <div style={{ color: '#94a3b8', fontSize: 11, marginTop: 2 }}>
        Threshold: {data.threshold}
      </div>
    )}
  </BaseNode>
));

export default ApprovalNode;
