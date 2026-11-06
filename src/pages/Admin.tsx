import { useEffect, useMemo, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useStaffRole } from "@/hooks/useStaffRole";
import { universities, freshersProcesses, type ProcessStep } from "@/data/universityData";
import type { GuideRow } from "@/hooks/useGuides";
import { toast } from "@/components/ui/sonner";
import { ArrowLeft, Check, X, Sparkles, Copy, Pencil, Trash2, Eye, EyeOff, Plus, ShieldCheck } from "lucide-react";

import UsersPanel from "@/components/admin/UsersPanel";

type Tab = "users" | "updates" | "guides" | "team";

const Spinner = () => (
  <div className="min-h-screen bg-background flex items-center justify-center">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
  </div>
);

const inputCls =
  "w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring";

const Admin = () => {
  const { user, loading: authLoading } = useAuth();
  const { isAdmin, isStaff, loading } = useStaffRole();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>("updates");

  if (authLoading || loading) return <Spinner />;
  if (!user || !isStaff) return <Navigate to="/dashboard" replace />;

  const tabs: { id: Tab; label: string }[] = [
    { id: "users", label: "Students" },
    { id: "updates", label: "Student updates" },
    { id: "guides", label: "School guides" },
    ...(isAdmin ? [{ id: "team" as Tab, label: "Team" }] : []),
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="gradient-hero px-6 pt-8 pb-10 text-primary-foreground">
        <div className="max-w-3xl mx-auto">
          <button onClick={() => navigate("/dashboard")} className="flex items-center gap-1.5 text-sm opacity-80 hover:opacity-100 mb-4">
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
          <h1 className="text-2xl font-display font-bold flex items-center gap-2"><ShieldCheck className="w-6 h-6" /> Admin panel</h1>
          <p className="text-sm opacity-75">{isAdmin ? "Admin" : "Moderator"}</p>
        </div>
      </header>
      <div className="max-w-3xl mx-auto px-6 -mt-5">
        <div className="bg-card rounded-xl shadow-card p-1.5 flex gap-1">
          {tabs.map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`flex-1 py-2.5 rounded-lg text-xs font-medium transition-all ${tab === t.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
              {t.label}
            </button>
          ))}
        </div>
      </div>
      <div className="max-w-3xl mx-auto px-6 py-6">
        {tab === "users" && <UsersPanel />}
        {tab === "updates" && <UpdatesPanel />}
        {tab === "guides" && <GuidesPanel />}
        {tab === "team" && isAdmin && <TeamPanel />}
      </div>
    </div>
  );
};

/* ───────── Crowd updates moderation ───────── */
const UpdatesPanel = () => {
  const { user } = useAuth();
  const [filter, setFilter] = useState<"pending" | "approved" | "rejected">("pending");
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const { data } = await supabase.from("crowd_updates").select("*").eq("status", filter).order("created_at", { ascending: false }).limit(100);
    setRows(data ?? []);
    setLoading(false);
  };
  useEffect(() => { load(); }, [filter]);

  const [reviews, setReviews] = useState<Record<string, any>>({});
  const [checking, setChecking] = useState<string | null>(null);

  const aiCheck = async (id: string) => {
    setChecking(id);
    const { data, error } = await supabase.functions.invoke("review-update", { body: { updateId: id } });
    setChecking(null);
    if (error || data?.error) return toast.error(data?.error || error?.message || "AI check failed");
    setReviews((r) => ({ ...r, [id]: data.review }));
  };

  const setStatus = async (id: string, status: "approved" | "rejected") => {
    const { error } = await supabase.from("crowd_updates").update({ status, reviewed_by: user!.id }).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success(status === "approved" ? "Published to students" : "Rejected");
    setRows((r) => r.filter((x) => x.id !== id));
  };

  const uniName = (id: string) => universities.find((u) => u.id === id)?.shortName ?? id;
  const recLabel: Record<string, string> = { approve: "Recommend: Approve", reject: "Recommend: Reject", needs_review: "Check with the school first" };

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        {(["pending", "approved", "rejected"] as const).map((f) => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium capitalize border ${filter === f ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground"}`}>
            {f}
          </button>
        ))}
      </div>
      {loading ? <p className="text-sm text-muted-foreground">Loading…</p> : rows.length === 0 ? (
        <p className="text-sm text-muted-foreground py-6 text-center">Nothing here.</p>
      ) : rows.map((u) => {
        const rv = reviews[u.id];
        return (
        <div key={u.id} className="bg-card border border-border rounded-xl p-4">
          <div className="flex justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[10px] font-semibold text-primary uppercase">{uniName(u.university)}</p>
              <h3 className="font-medium text-sm text-foreground">{u.title}</h3>
              <p className="text-xs text-muted-foreground mt-1 whitespace-pre-wrap">{u.content}</p>
              <p className="text-[10px] text-muted-foreground mt-2">{new Date(u.created_at).toLocaleString("en-NG")}</p>
            </div>
            {filter === "pending" && (
              <div className="flex flex-col gap-2 flex-shrink-0">
                <button onClick={() => setStatus(u.id, "approved")} className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg bg-primary text-primary-foreground"><Check className="w-3.5 h-3.5" /> Approve</button>
                <button onClick={() => setStatus(u.id, "rejected")} className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg border border-border text-destructive"><X className="w-3.5 h-3.5" /> Reject</button>
                <button onClick={() => aiCheck(u.id)} disabled={checking === u.id} className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg border border-border text-primary disabled:opacity-50"><Sparkles className="w-3.5 h-3.5" /> {checking === u.id ? "Checking…" : "AI check"}</button>
              </div>
            )}
          </div>
          {rv && (
            <div className={`mt-3 rounded-lg border p-3 text-xs space-y-1 ${rv.recommendation === "approve" ? "border-primary/40 bg-primary/5" : rv.recommendation === "reject" ? "border-destructive/40 bg-destructive/5" : "border-accent bg-accent/10"}`}>
              <p className="font-semibold text-foreground">{recLabel[rv.recommendation] ?? rv.recommendation} · {rv.confidence} confidence</p>
              {rv.related_task && <p className="text-muted-foreground">Related task: {rv.related_task}</p>}
              <p className="text-foreground">{rv.reason}</p>
              {rv.conflicts?.length > 0 && (
                <ul className="list-disc pl-4 text-muted-foreground">{rv.conflicts.map((c: string, i: number) => <li key={i}>{c}</li>)}</ul>
              )}
              <p className="text-[10px] text-muted-foreground">AI suggestion only — you make the final call.</p>
            </div>
          )}
        </div>
      );})}
    </div>
  );
};

/* ───────── Guides editor ───────── */
const GuidesPanel = () => {
  const { user } = useAuth();
  const [uniId, setUniId] = useState("unical");
  const [search, setSearch] = useState("");
  const [rows, setRows] = useState<GuideRow[]>([]);
  const [busy, setBusy] = useState<string | null>(null);
  const [editing, setEditing] = useState<GuideRow | null>(null);
  const uni = universities.find((u) => u.id === uniId)!;

  const filteredUnis = useMemo(() => {
    const q = search.toLowerCase();
    return universities.filter((u) => !q || u.name.toLowerCase().includes(q) || u.shortName.toLowerCase().includes(q));
  }, [search]);

  const load = async () => {
    const { data } = await supabase.from("institution_guides").select("*").eq("university", uniId).order("sort_order");
    setRows((data as GuideRow[]) ?? []);
  };
  useEffect(() => { load(); }, [uniId]);

  const rowFor = (pid: string) => rows.find((r) => r.process_id === pid);

  const copyDefault = async (idx: number) => {
    const t = freshersProcesses[idx];
    setBusy(t.id);
    const { error } = await supabase.from("institution_guides").upsert({
      university: uniId, process_id: t.id, title: t.title, icon: t.icon, category: t.category,
      deadline: t.deadline ?? null, steps: t.steps as any, sort_order: idx, status: "draft", source: "manual", updated_by: user!.id,
    }, { onConflict: "university,process_id" });
    setBusy(null);
    if (error) return toast.error(error.message);
    load();
  };

  const aiDraft = async (idx: number) => {
    const t = freshersProcesses[idx];
    setBusy(t.id);
    const { data, error } = await supabase.functions.invoke("generate-guide", {
      body: { universityId: uniId, universityName: uni.name, template: { ...t, deadline: t.deadline }, sortOrder: idx },
    });
    setBusy(null);
    if (error || data?.error) return toast.error(data?.error || error?.message || "AI draft failed");
    toast.success(`AI draft ready: ${t.title}`);
    load();
  };

  const aiDraftAll = async () => {
    for (let i = 0; i < freshersProcesses.length; i++) {
      if (!rowFor(freshersProcesses[i].id)) await aiDraft(i);
    }
  };

  const setStatus = async (r: GuideRow, status: string) => {
    const { error } = await supabase.from("institution_guides").update({ status, updated_by: user!.id }).eq("id", r.id);
    if (error) return toast.error(error.message);
    load();
  };

  const publishAll = async () => {
    const { error } = await supabase.from("institution_guides").update({ status: "published" }).eq("university", uniId).eq("status", "draft");
    if (error) return toast.error(error.message);
    toast.success("All drafts published");
    load();
  };

  const remove = async (r: GuideRow) => {
    if (!confirm(`Delete "${r.title}" for ${uni.shortName}?`)) return;
    await supabase.from("institution_guides").delete().eq("id", r.id);
    load();
  };

  const published = rows.filter((r) => r.status === "published").length;

  return (
    <div className="space-y-4">
      <div className="bg-card border border-border rounded-xl p-4 space-y-2">
        <label className="text-xs font-medium text-muted-foreground">School</label>
        <input className={inputCls} placeholder="Search schools…" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className={inputCls} value={uniId} onChange={(e) => setUniId(e.target.value)}>
          {filteredUnis.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
        </select>
        <p className="text-xs text-muted-foreground">
          {published > 0
            ? `${published} published guide(s). Students at ${uni.shortName} see only published guides.`
            : `No published guides yet — students at ${uni.shortName} currently see the default guides.`}
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          <button onClick={aiDraftAll} disabled={!!busy} className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg bg-primary text-primary-foreground disabled:opacity-50">
            <Sparkles className="w-3.5 h-3.5" /> AI draft all missing
          </button>
          <button onClick={publishAll} className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg border border-border">
            <Eye className="w-3.5 h-3.5" /> Publish all drafts
          </button>
        </div>
      </div>

      {freshersProcesses.map((t, idx) => {
        const r = rowFor(t.id);
        return (
          <div key={t.id} className="bg-card border border-border rounded-xl p-3 flex items-center gap-3">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{r?.title ?? t.title}</p>
              <p className="text-[11px] text-muted-foreground">
                {!r ? "Not created" : `${r.status === "published" ? "Published" : "Draft"} · ${r.source === "ai" ? "AI written" : "Manual"} · ${Array.isArray(r.steps) ? r.steps.length : 0} steps`}
              </p>
            </div>
            {busy === t.id ? <span className="text-xs text-muted-foreground">Working…</span> : !r ? (
              <div className="flex gap-1">
                <button title="Copy default guide" onClick={() => copyDefault(idx)} className="p-2 rounded-lg border border-border"><Copy className="w-3.5 h-3.5" /></button>
                <button title="AI draft" onClick={() => aiDraft(idx)} className="p-2 rounded-lg border border-border text-primary"><Sparkles className="w-3.5 h-3.5" /></button>
              </div>
            ) : (
              <div className="flex gap-1">
                <button title="Edit" onClick={() => setEditing(r)} className="p-2 rounded-lg border border-border"><Pencil className="w-3.5 h-3.5" /></button>
                {r.status === "published"
                  ? <button title="Unpublish" onClick={() => setStatus(r, "draft")} className="p-2 rounded-lg border border-border"><EyeOff className="w-3.5 h-3.5" /></button>
                  : <button title="Publish" onClick={() => setStatus(r, "published")} className="p-2 rounded-lg border border-border text-primary"><Eye className="w-3.5 h-3.5" /></button>}
                <button title="Redo with AI" onClick={() => aiDraft(idx)} className="p-2 rounded-lg border border-border"><Sparkles className="w-3.5 h-3.5" /></button>
                <button title="Delete" onClick={() => remove(r)} className="p-2 rounded-lg border border-border text-destructive"><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
            )}
          </div>
        );
      })}

      {editing && <GuideEditor row={editing} onClose={() => setEditing(null)} onSaved={() => { setEditing(null); load(); }} />}
    </div>
  );
};

const lines = (s: string) => s.split("\n").map((x) => x.trim()).filter(Boolean);

const GuideEditor = ({ row, onClose, onSaved }: { row: GuideRow; onClose: () => void; onSaved: () => void }) => {
  const { user } = useAuth();
  const [title, setTitle] = useState(row.title);
  const [deadline, setDeadline] = useState(row.deadline ?? "");
  const [steps, setSteps] = useState<ProcessStep[]>(Array.isArray(row.steps) ? row.steps : []);
  const [saving, setSaving] = useState(false);

  const upd = (i: number, patch: Partial<ProcessStep>) => setSteps((s) => s.map((x, j) => (j === i ? { ...x, ...patch } : x)));

  const save = async () => {
    setSaving(true);
    const clean = steps.filter((s) => s.title.trim()).map((s, i) => ({ ...s, id: i + 1 }));
    const { error } = await supabase.from("institution_guides").update({
      title: title.trim(), deadline: deadline.trim() || null, steps: clean as any, source: "manual", updated_by: user!.id,
    }).eq("id", row.id);
    setSaving(false);
    if (error) return toast.error(error.message);
    toast.success("Saved");
    onSaved();
  };

  return (
    <div className="fixed inset-0 z-50 bg-foreground/40 flex items-start justify-center overflow-y-auto p-4">
      <div className="bg-background rounded-xl w-full max-w-2xl p-5 space-y-3 my-8">
        <div className="flex justify-between items-center">
          <h2 className="font-display font-bold text-lg">Edit guide</h2>
          <button onClick={onClose}><X className="w-5 h-5" /></button>
        </div>
        <input className={inputCls} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
        <input className={inputCls} value={deadline} onChange={(e) => setDeadline(e.target.value)} placeholder="Deadline (e.g. Within 2 weeks of resumption)" />
        {steps.map((s, i) => (
          <div key={i} className="border border-border rounded-lg p-3 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold text-primary">STEP {i + 1}</span>
              <button onClick={() => setSteps((x) => x.filter((_, j) => j !== i))} className="text-destructive"><Trash2 className="w-3.5 h-3.5" /></button>
            </div>
            <input className={inputCls} value={s.title} onChange={(e) => upd(i, { title: e.target.value })} placeholder="Step title" />
            <textarea className={inputCls} rows={2} value={s.description} onChange={(e) => upd(i, { description: e.target.value })} placeholder="What to do" />
            <input className={inputCls} value={s.location ?? ""} onChange={(e) => upd(i, { location: e.target.value || undefined })} placeholder="Office / location" />
            <textarea className={inputCls} rows={2} value={(s.documents ?? []).join("\n")} onChange={(e) => upd(i, { documents: lines(e.target.value) })} placeholder="Documents needed (one per line)" />
            <textarea className={inputCls} rows={2} value={(s.tips ?? []).join("\n")} onChange={(e) => upd(i, { tips: lines(e.target.value) })} placeholder="Tips (one per line)" />
          </div>
        ))}
        <button onClick={() => setSteps((x) => [...x, { id: x.length + 1, title: "", description: "" }])} className="flex items-center gap-1 text-xs text-primary">
          <Plus className="w-3.5 h-3.5" /> Add step
        </button>
        <div className="flex justify-end gap-2 pt-2">
          <button onClick={onClose} className="px-4 py-2 rounded-lg border border-border text-sm">Cancel</button>
          <button onClick={save} disabled={saving} className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm disabled:opacity-50">{saving ? "Saving…" : "Save"}</button>
        </div>
      </div>
    </div>
  );
};

/* ───────── Team ───────── */
const TeamPanel = () => {
  const [staff, setStaff] = useState<{ user_id: string; email: string; role: string }[]>([]);
  const [email, setEmail] = useState("");

  const load = async () => {
    const { data, error } = await supabase.rpc("admin_list_staff");
    if (error) return toast.error(error.message);
    setStaff(data ?? []);
  };
  useEffect(() => { load(); }, []);

  const change = async (em: string, role: "admin" | "moderator", grant: boolean) => {
    const { error } = await supabase.rpc("admin_set_role_by_email", { _email: em, _role: role, _grant: grant });
    if (error) return toast.error(error.message);
    toast.success(grant ? `${em} is now a ${role}` : `Removed ${role} from ${em}`);
    setEmail("");
    load();
  };

  return (
    <div className="space-y-4">
      <form onSubmit={(e) => { e.preventDefault(); if (email.trim()) change(email.trim(), "moderator", true); }}
        className="bg-card border border-border rounded-xl p-4 space-y-2">
        <label className="text-xs font-medium text-muted-foreground">Add a moderator (they must already have an account)</label>
        <div className="flex gap-2">
          <input type="email" className={inputCls} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="student@email.com" required />
          <button className="px-4 rounded-lg bg-primary text-primary-foreground text-sm">Add</button>
        </div>
      </form>
      {staff.map((s) => (
        <div key={s.user_id + s.role} className="bg-card border border-border rounded-xl p-3 flex items-center justify-between">
          <div>
            <p className="text-sm text-foreground">{s.email}</p>
            <p className="text-[11px] text-muted-foreground capitalize">{s.role}</p>
          </div>
          {s.role === "moderator" && (
            <button onClick={() => change(s.email, "moderator", false)} className="text-xs text-destructive">Remove</button>
          )}
        </div>
      ))}
    </div>
  );
};

export default Admin;
