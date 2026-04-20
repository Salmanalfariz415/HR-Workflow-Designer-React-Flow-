import { useState, useEffect } from 'react';
import { getAutomations } from '../api/mockApi';

const useAutomations = () => {
  const [automations, setAutomations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAutomations().then((res) => {
      setAutomations(res.data);
      setLoading(false);
    });
  }, []);

  return { automations, loading };
};

export default useAutomations;
