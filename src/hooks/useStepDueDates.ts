import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';

export type StepDueDate = {
  process_id: string;
  step_id: number;
  due_date: string; // YYYY-MM-DD
};

export function useStepDueDates() {
  const { user } = useAuth();
  const [dueDates, setDueDates] = useState<StepDueDate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { setDueDates([]); setLoading(false); return; }
    setLoading(true);
    supabase
      .from('step_due_dates')
      .select('process_id, step_id, due_date')
      .eq('user_id', user.id)
      .then(({ data }) => {
        setDueDates(data || []);
        setLoading(false);
      });
  }, [user]);

  const getDueDate = useCallback(
    (processId: string, stepId: number) =>
      dueDates.find(d => d.process_id === processId && d.step_id === stepId)?.due_date,
    [dueDates]
  );

  const setDueDate = useCallback(async (processId: string, stepId: number, date: string | null) => {
    if (!user) return;
    if (!date) {
      setDueDates(prev => prev.filter(d => !(d.process_id === processId && d.step_id === stepId)));
      await supabase.from('step_due_dates').delete()
        .eq('user_id', user.id).eq('process_id', processId).eq('step_id', stepId);
      return;
    }
    setDueDates(prev => {
      const others = prev.filter(d => !(d.process_id === processId && d.step_id === stepId));
      return [...others, { process_id: processId, step_id: stepId, due_date: date }];
    });
    await supabase.from('step_due_dates').upsert(
      { user_id: user.id, process_id: processId, step_id: stepId, due_date: date },
      { onConflict: 'user_id,process_id,step_id' }
    );
  }, [user]);

  return { dueDates, getDueDate, setDueDate, loading };
}
