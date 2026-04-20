import { useCallback } from 'react';
import useWorkflowStore from '../store/workflowStore';
import { postSimulate } from '../api/mockApi';

const useSimulation = () => {
  const getWorkflowJSON = useWorkflowStore((s) => s.getWorkflowJSON);
  const setSimulationResult = useWorkflowStore((s) => s.setSimulationResult);
  const setIsSimulating = useWorkflowStore((s) => s.setIsSimulating);
  const isSimulating = useWorkflowStore((s) => s.isSimulating);
  const simulationResult = useWorkflowStore((s) => s.simulationResult);

  const runSimulation = useCallback(async () => {
    setIsSimulating(true);
    setSimulationResult(null);
    const workflow = getWorkflowJSON();
    const result = await postSimulate(workflow);
    setSimulationResult(result);
    setIsSimulating(false);
  }, [getWorkflowJSON, setSimulationResult, setIsSimulating]);

  return { runSimulation, isSimulating, simulationResult };
};

export default useSimulation;
