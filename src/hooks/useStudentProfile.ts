import { useState, useCallback, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';

export interface StudentProfile {
  university: string;
  faculty: string;
  department: string;
  level: string;
  stage?: string;
  displayName?: string;
}

export function useStudentProfile() {
  const { user, loading: authLoading } = useAuth();
  const [profile, setProfileState] = useState<StudentProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Wait for auth to finish hydrating before deciding anything
    if (authLoading) {
      setLoading(true);
      return;
    }

    if (!user) {
      setProfileState(null);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);

    const fetchProfile = async () => {
      const { data } = await supabase
        .from('profiles')
        .select('university, faculty, department, level, stage')
        .eq('user_id', user.id)
        .single();

      if (cancelled) return;

      if (data?.university && data?.faculty && data?.department && data?.level) {
        setProfileState({
          university: data.university,
          faculty: data.faculty,
          department: data.department,
          level: data.level,
          stage: data.stage,
        });
      } else {
        setProfileState(null);
      }
      setLoading(false);
    };

    fetchProfile();

    return () => {
      cancelled = true;
    };
  }, [user, authLoading]);


  const setProfile = useCallback(async (p: StudentProfile) => {
    if (!user) return;
    await supabase
      .from('profiles')
      .update({
        university: p.university,
        faculty: p.faculty,
        department: p.department,
        level: p.level,
        ...(p.stage ? { stage: p.stage } : {}),
        ...(p.displayName ? { display_name: p.displayName } : {}),
      })
      .eq('user_id', user.id);
    setProfileState(p);
  }, [user]);

  const clearProfile = useCallback(async () => {
    if (!user) return;
    await supabase
      .from('profiles')
      .update({ university: null, faculty: null, department: null, level: null })
      .eq('user_id', user.id);
    setProfileState(null);
  }, [user]);

  return { profile, setProfile, clearProfile, loading };
}
