import { memo } from 'react';
import BaseNode from './BaseNode';

const StartNode = memo(({ data }) => (
  <BaseNode data={data} icon="▶" hasInput={false}>
    {data.metadata && (
      <div style={{ color: '#94a3b8', fontSize: 11, marginTop: 4 }}>{data.metadata}</div>
    )}
  </BaseNode>
));

export default StartNode;
