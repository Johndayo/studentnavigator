import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { universities } from "@/data/universityData";
import { Search } from "lucide-react";

type UserRow = {
  user_id: string;
  contact: string | null;
  display_name: string | null;
  university: string | null;
  faculty: string | null;
  department: string | null;
  level: string | null;
  stage: string | null;
  created_at: string;
  last_sign_in_at: string | null;
  steps_done: number;
  docs_checked: number;
};

const fmt = (d: string | null) => (d ? new Date(d).toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric" }) : "—");
const schoolName = (id: string | null) => {
  if (!id) return null;
  const u = universities.find((x) => x.id === id);
  return u ? u.shortName : id;
};

const UsersPanel = () => {
  const [rows, setRows] = useState<UserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [school, setSchool] = useState("all");

  useEffect(() => {
    supabase.rpc("admin_list_users").then(({ data, error }) => {
      if (error) setError("Couldn't load users.");
      else setRows((data ?? []) as UserRow[]);
      setLoading(false);
    });
  }, []);

  const schools = useMemo(() => {
    const counts: Record<string, number> = {};
    rows.forEach((r) => { const k = r.university ?? "none"; counts[k] = (counts[k] ?? 0) + 1; });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }, [rows]);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return rows.filter((r) =>
      (school === "all" || (r.university ?? "none") === school) &&
      (!s || [r.display_name, r.contact, schoolName(r.university)].some((v) => v?.toLowerCase().includes(s))));
  }, [rows, q, school]);

  const weekAgo = Date.now() - 7 * 864e5;
  const stats = [
    { label: "Total students", value: rows.length },
    { label: "Finished setup", value: rows.filter((r) => r.university).length },
    { label: "New this week", value: rows.filter((r) => new Date(r.created_at).getTime() > weekAgo).length },
    { label: "Started tasks", value: rows.filter((r) => Number(r.steps_done) > 0).length },
  ];

  if (loading) return <p className="text-sm text-muted-foreground text-center py-8">Loading students…</p>;
  if (error) return <p className="text-sm text-destructive text-center py-8">{error}</p>;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {stats.map((s) => (
          <div key={s.label} className="bg-card rounded-xl shadow-card p-4">
            <p className="text-2xl font-display font-bold text-foreground">{s.value}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, email or school"
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
        </div>
        <select value={school} onChange={(e) => setSchool(e.target.value)}
          className="px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm">
          <option value="all">All schools ({rows.length})</option>
          {schools.map(([id, n]) => (
            <option key={id} value={id}>{id === "none" ? "Not set up yet" : schoolName(id)} ({n})</option>
          ))}
        </select>
      </div>

      <p className="text-xs text-muted-foreground">Showing {filtered.length} of {rows.length}</p>

      <div className="space-y-2">
        {filtered.map((r) => (
          <div key={r.user_id} className="bg-card rounded-xl shadow-card p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-medium text-foreground truncate">{r.display_name || "No name yet"}</p>
                <p className="text-xs text-muted-foreground truncate">{r.contact || "—"}</p>
              </div>
              <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary whitespace-nowrap">
                {schoolName(r.university) ?? "Not set up"}
              </span>
            </div>
            <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-muted-foreground">
              <span>Level: <b className="text-foreground font-medium">{r.level || "—"}</b></span>
              <span>Steps done: <b className="text-foreground font-medium">{r.steps_done}</b></span>
              <span>Joined: <b className="text-foreground font-medium">{fmt(r.created_at)}</b></span>
              <span>Last seen: <b className="text-foreground font-medium">{fmt(r.last_sign_in_at)}</b></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UsersPanel;
