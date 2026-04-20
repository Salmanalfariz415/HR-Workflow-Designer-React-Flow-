import { memo } from 'react';
import BaseNode from './BaseNode';

const EndNode = memo(({ data }) => (
  <BaseNode data={data} icon="⏹" hasOutput={false}>
    {data.message && (
      <div style={{ color: '#94a3b8', fontSize: 11, marginTop: 4 }}>{data.message}</div>
    )}
  </BaseNode>
));

export default EndNode;
