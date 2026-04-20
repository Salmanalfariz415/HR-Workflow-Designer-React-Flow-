import { create } from 'zustand';
import {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
} from 'reactflow';
import { v4 as uuidv4 } from 'uuid';

const initialNodeData = {
  start: { title: 'Start', metadata: '' },
  task: { title: 'New Task', description: '', assignee: '', dueDate: '' },
  approval: { title: 'Approval', approverRole: '', threshold: 1 },
  automated: { title: 'Automated Step', actionId: '', parameters: {} },
  end: { title: 'End', message: '', summaryFlag: false },
};

const useWorkflowStore = create((set, get) => ({
  nodes: [],
  edges: [],
  selectedNodeId: null,
  simulationResult: null,
  isSimulating: false,

  onNodesChange: (changes) => {
    set((state) => ({
      nodes: applyNodeChanges(changes, state.nodes),
    }));
  },

  onEdgesChange: (changes) => {
    set((state) => ({
      edges: applyEdgeChanges(changes, state.edges),
    }));
  },

  onConnect: (connection) => {
    set((state) => ({
      edges: addEdge(
        { ...connection, animated: true, style: { stroke: '#6366f1', strokeWidth: 2 } },
        state.edges
      ),
    }));
  },

  addNode: (nodeType, position) => {
    const id = uuidv4();
    const newNode = {
      id,
      type: nodeType,
      position,
      data: { ...initialNodeData[nodeType], nodeType },
    };
    set((state) => ({ nodes: [...state.nodes, newNode] }));
  },

  updateNodeData: (nodeId, data) => {
    set((state) => ({
      nodes: state.nodes.map((n) =>
        n.id === nodeId ? { ...n, data: { ...n.data, ...data } } : n
      ),
    }));
  },

  deleteNode: (nodeId) => {
    set((state) => ({
      nodes: state.nodes.filter((n) => n.id !== nodeId),
      edges: state.edges.filter((e) => e.source !== nodeId && e.target !== nodeId),
      selectedNodeId: state.selectedNodeId === nodeId ? null : state.selectedNodeId,
    }));
  },

  setSelectedNodeId: (nodeId) => {
    set({ selectedNodeId: nodeId });
  },

  clearSelection: () => {
    set({ selectedNodeId: null });
  },

  getWorkflowJSON: () => {
    const { nodes, edges } = get();
    return { nodes, edges };
  },

  setSimulationResult: (result) => {
    set({ simulationResult: result });
  },

  setIsSimulating: (val) => {
    set({ isSimulating: val });
  },

  clearCanvas: () => {
    set({ nodes: [], edges: [], selectedNodeId: null, simulationResult: null });
  },
}));

export default useWorkflowStore;
