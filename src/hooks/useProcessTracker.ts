import { useState, useCallback, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';

export function useProcessTracker() {
  const { user } = useAuth();
  const [completedSteps, setCompletedState] = useState<Record<string, number[]>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { setCompletedState({}); setLoading(false); return; }
    setLoading(true);
    supabase
      .from('student_progress')
      .select('process_id, step_id')
      .eq('user_id', user.id)
      .then(({ data }) => {
        const map: Record<string, number[]> = {};
        data?.forEach(d => {
          if (!map[d.process_id]) map[d.process_id] = [];
          map[d.process_id].push(d.step_id);
        });
        setCompletedState(map);
        setLoading(false);
      });
  }, [user]);

  const toggleStep = useCallback(async (processId: string, stepId: number) => {
    if (!user) return;
    const steps = completedSteps[processId] || [];
    const isCompleted = steps.includes(stepId);

    if (isCompleted) {
      setCompletedState(prev => ({
        ...prev,
        [processId]: (prev[processId] || []).filter(s => s !== stepId),
      }));
      await supabase.from('student_progress')
        .delete()
        .eq('user_id', user.id)
        .eq('process_id', processId)
        .eq('step_id', stepId);
    } else {
      setCompletedState(prev => ({
        ...prev,
        [processId]: [...(prev[processId] || []), stepId],
      }));
      await supabase.from('student_progress')
        .insert({ user_id: user.id, process_id: processId, step_id: stepId });
    }
  }, [user, completedSteps]);

  const isStepCompleted = useCallback((processId: string, stepId: number) => {
    return (completedSteps[processId] || []).includes(stepId);
  }, [completedSteps]);

  const getProgress = useCallback((processId: string, totalSteps: number) => {
    const completed = (completedSteps[processId] || []).length;
    return totalSteps > 0 ? Math.round((completed / totalSteps) * 100) : 0;
  }, [completedSteps]);

  return { completedSteps, toggleStep, isStepCompleted, getProgress, loading };
}
