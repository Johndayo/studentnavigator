import { create } from 'zustand';

// Simple state management without external deps - using module-level state
import { useState, useCallback } from 'react';

export interface StudentProfile {
  university: string;
  faculty: string;
  department: string;
  level: string;
}

const STORAGE_KEY = 'student-navigator-profile';

export function useStudentProfile() {
  const [profile, setProfileState] = useState<StudentProfile | null>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const setProfile = useCallback((p: StudentProfile) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
    setProfileState(p);
  }, []);

  const clearProfile = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setProfileState(null);
  }, []);

  return { profile, setProfile, clearProfile };
}
