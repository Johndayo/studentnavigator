import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { freshersProcesses, type ProcessGuide } from "@/data/universityData";

export type GuideRow = {
  id: string;
  university: string;
  process_id: string;
  title: string;
  icon: string;
  category: string;
  deadline: string | null;
  steps: any;
  sort_order: number;
  status: string;
  source: string;
};

export const rowToGuide = (r: GuideRow): ProcessGuide => ({
  id: r.process_id,
  title: r.title,
  icon: r.icon,
  category: r.category as ProcessGuide["category"],
  deadline: r.deadline ?? undefined,
  steps: Array.isArray(r.steps) ? r.steps : [],
});

/** Published guides for a school; falls back to the default guides when the school has none yet. */
export function useGuides(university?: string | null) {
  const [guides, setGuides] = useState<ProcessGuide[]>(freshersProcesses);
  const [isCustom, setIsCustom] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!university) { setLoading(false); return; }
    let cancelled = false;
    setLoading(true);
    supabase
      .from("institution_guides")
      .select("*")
      .eq("university", university)
      .eq("status", "published")
      .order("sort_order")
      .then(({ data }) => {
        if (cancelled) return;
        if (data && data.length) {
          setGuides((data as GuideRow[]).map(rowToGuide));
          setIsCustom(true);
        } else {
          setGuides(freshersProcesses);
          setIsCustom(false);
        }
        setLoading(false);
      });
    return () => { cancelled = true; };
  }, [university]);

  return { guides, isCustom, loading };
}
