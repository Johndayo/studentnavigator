import { useState, useCallback, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';

export function useDocumentChecklist() {
  const { user } = useAuth();
  const [checked, setCheckedState] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!user) { setCheckedState({}); return; }
    supabase
      .from('document_checks')
      .select('document_id, checked')
      .eq('user_id', user.id)
      .then(({ data }) => {
        const map: Record<string, boolean> = {};
        data?.forEach(d => { map[d.document_id] = d.checked; });
        setCheckedState(map);
      });
  }, [user]);

  const toggle = useCallback(async (id: string) => {
    if (!user) return;
    const newVal = !checked[id];
    setCheckedState(prev => ({ ...prev, [id]: newVal }));

    if (newVal) {
      await supabase.from('document_checks').upsert(
        { user_id: user.id, document_id: id, checked: true },
        { onConflict: 'user_id,document_id' }
      );
    } else {
      await supabase.from('document_checks')
        .delete()
        .eq('user_id', user.id)
        .eq('document_id', id);
    }
  }, [user, checked]);

  return { checked, toggle };
}
