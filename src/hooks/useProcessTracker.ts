import { useState, useCallback } from 'react';

const STORAGE_KEY = 'student-navigator-steps';

export function useProcessTracker() {
  const [completedSteps, setCompletedState] = useState<Record<string, number[]>>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  });

  const toggleStep = useCallback((processId: string, stepId: number) => {
    setCompletedState(prev => {
      const steps = prev[processId] || [];
      const next = steps.includes(stepId)
        ? { ...prev, [processId]: steps.filter(s => s !== stepId) }
        : { ...prev, [processId]: [...steps, stepId] };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const isStepCompleted = useCallback((processId: string, stepId: number) => {
    return (completedSteps[processId] || []).includes(stepId);
  }, [completedSteps]);

  const getProgress = useCallback((processId: string, totalSteps: number) => {
    const completed = (completedSteps[processId] || []).length;
    return totalSteps > 0 ? Math.round((completed / totalSteps) * 100) : 0;
  }, [completedSteps]);

  return { completedSteps, toggleStep, isStepCompleted, getProgress };
}
