import { ReactFlowProvider } from 'reactflow';
import Sidebar from './components/Sidebar/Sidebar';
import Canvas from './components/Canvas/Canvas';
import NodeEditPanel from './components/NodeEditPanel/NodeEditPanel';
import SimulationPanel from './components/SimulationPanel/SimulationPanel';

const App = () => {
  return (
    <ReactFlowProvider>
      <div className="app-layout">
        <Sidebar />
        <div className="main-area">
          <Canvas />
          <NodeEditPanel />
          <SimulationPanel />
        </div>
      </div>
    </ReactFlowProvider>
  );
};

export default App;
