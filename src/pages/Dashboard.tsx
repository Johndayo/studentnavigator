import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate, Navigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useStudentProfile } from "@/hooks/useStudentProfile";
import { stageStartIndex } from "@/lib/onboarding";
import { useProcessTracker } from "@/hooks/useProcessTracker";
import { useStepDueDates } from "@/hooks/useStepDueDates";
import { useDocumentChecklist } from "@/hooks/useDocumentChecklist";
import CrowdUpdates from "@/components/CrowdUpdates";
import {
  universities,
  deadlineAlerts,
  documentChecklist,
  type ProcessGuide,
} from "@/data/universityData";
import { useGuides } from "@/hooks/useGuides";
import { useStaffRole } from "@/hooks/useStaffRole";
import { daysUntil, filterUpcomingDeadlineAlerts, shouldRemind, fireReminders, notificationsSupported, type ReminderItem } from "@/lib/reminders";
import {
  CheckCircle,
  CreditCard,
  Building,
  GraduationCap,
  BookOpen,
  ClipboardList,
  Clock,
  FileText,
  AlertTriangle,
  ChevronRight,
  LogOut,
  MapPin,
  Bell,
  CheckSquare,
  MessageSquare,
  User,
  Heart,
  IdCard,
  PlayCircle,
  Library,
  Award,
  Hash,
  ShieldCheck,
} from "lucide-react";
import heroLogo from "@/assets/hero-logo.png";

const iconMap: Record<string, React.ReactNode> = {
  CheckCircle: <CheckCircle className="w-5 h-5" />,
  CreditCard: <CreditCard className="w-5 h-5" />,
  Building: <Building className="w-5 h-5" />,
  GraduationCap: <GraduationCap className="w-5 h-5" />,
  BookOpen: <BookOpen className="w-5 h-5" />,
  ClipboardList: <ClipboardList className="w-5 h-5" />,
  Heart: <Heart className="w-5 h-5" />,
  IdCard: <IdCard className="w-5 h-5" />,
  PlayCircle: <PlayCircle className="w-5 h-5" />,
  Library: <Library className="w-5 h-5" />,
  Award: <Award className="w-5 h-5" />,
  Hash: <Hash className="w-5 h-5" />,
  FileText: <FileText className="w-5 h-5" />,
};

type Tab = "tasks" | "deadlines" | "documents" | "updates";

const Dashboard = () => {
  const { user, signOut } = useAuth();
  const { profile, clearProfile, loading: profileLoading } = useStudentProfile();
  const { getProgress, isStepCompleted } = useProcessTracker();
  const { dueDates } = useStepDueDates();
  const { checked, toggle } = useDocumentChecklist();
  const { guides: freshersProcesses, loading: guidesLoading } = useGuides(profile?.university);
  const { isStaff } = useStaffRole();
  const navigate = useNavigate();
  const [showEarlier, setShowEarlier] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>("tasks");
  const [displayName, setDisplayName] = useState<string | null>(null);
  const [notifPerm, setNotifPerm] = useState<string>(notificationsSupported() ? Notification.permission : "unsupported");

  useEffect(() => {
    if (!user) return;
    supabase
      .from("profiles")
      .select("display_name")
      .eq("user_id", user.id)
      .single()
      .then(({ data }) => {
        if (data?.display_name) setDisplayName(data.display_name);
      });
  }, [user]);

  // Browser reminders for steps due soon
  useEffect(() => {
    if (notifPerm !== "granted" || guidesLoading) return;
    const items: ReminderItem[] = [];
    for (const d of dueDates) {
      if (isStepCompleted(d.process_id, d.step_id)) continue;
      const proc = freshersProcesses.find((p) => p.id === d.process_id);
      const step = proc?.steps.find((s) => s.id === d.step_id);
      if (!proc || !step) continue;
      const days = daysUntil(d.due_date);
      if (!shouldRemind(days)) continue;
      items.push({
        key: `${d.process_id}-${d.step_id}-${d.due_date}`,
        title: days < 0 ? "Overdue step" : days === 0 ? "Due today" : `Due in ${days} day${days > 1 ? "s" : ""}`,
        body: `${proc.title}: ${step.title}`,
        days,
      });
    }
    fireReminders(items);
  }, [notifPerm, dueDates, freshersProcesses, guidesLoading]);

  const enableNotifications = async () => {
    if (!notificationsSupported()) return;
    const p = await Notification.requestPermission();
    setNotifPerm(p);
  };

  if (profileLoading || guidesLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  if (!profile) {
    return <Navigate to="/onboarding" replace />;
  }

  const uni = universities.find((u) => u.id === profile.university);
  const faculty = uni?.faculties.find((f) => f.id === profile.faculty);
  const dept = faculty?.departments.find((d) => d.id === profile.department);

  const checkedCount = documentChecklist.filter((d) => checked[d.id]).length;
  const upcomingDeadlineAlerts = filterUpcomingDeadlineAlerts(deadlineAlerts);

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: "tasks", label: "Tasks", icon: <ClipboardList className="w-4 h-4" /> },
    { id: "deadlines", label: "Alerts", icon: <Bell className="w-4 h-4" /> },
    { id: "documents", label: "Docs", icon: <CheckSquare className="w-4 h-4" /> },
    { id: "updates", label: "Updates", icon: <MessageSquare className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="gradient-hero px-6 pt-8 pb-12 text-primary-foreground">
        <div className="max-w-lg mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <img src={heroLogo} alt="" className="w-8 h-8" />
              <span className="font-display font-bold text-sm opacity-90">Student Navigator</span>
            </div>
            <div className="flex items-center gap-2">
              {isStaff && (
                <button
                  onClick={() => navigate("/admin")}
                  aria-label="Admin panel"
                  className="p-2 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
                >
                  <ShieldCheck className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={() => navigate("/profile")}
                className="p-2 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
              >
                <User className="w-4 h-4" />
              </button>
              <button
                onClick={async () => {
                  await signOut();
                  navigate("/");
                }}
                aria-label="Sign out"
                title="Sign out"
                className="p-2 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-sm opacity-75 mb-1">
              {displayName ? `Welcome, ${displayName}` : "Welcome to"}
            </p>
            <h1 className="text-2xl font-display font-bold mb-1">{uni?.shortName || "University"}</h1>
            <div className="flex items-center gap-2 text-sm opacity-80">
              <MapPin className="w-3.5 h-3.5" />
              <span>{dept?.name} • {faculty?.name}</span>
            </div>
            <p className="text-xs opacity-60 mt-1">{profile.level}</p>
          </motion.div>
        </div>
      </header>

      {/* Tabs */}
      <div className="max-w-lg mx-auto px-6 -mt-5">
        <div className="bg-card rounded-xl shadow-card p-1.5 flex gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-1 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-lg mx-auto px-6 py-6">
        {activeTab === "tasks" && (
          <motion.div key="tasks" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
            <h2 className="font-display font-bold text-lg text-foreground mb-4">Your Clearance Tasks</h2>
            {(() => {
              const start = stageStartIndex(profile.stage, freshersProcesses.map((p) => p.id));
              const earlier = freshersProcesses.slice(0, start);
              return (<>
                {earlier.length > 0 && (
                  <button onClick={() => setShowEarlier((v) => !v)} className="w-full text-left text-xs text-muted-foreground py-2 hover:text-foreground">
                    {showEarlier ? "Hide" : "Show"} {earlier.length} earlier tasks you've likely done
                  </button>
                )}
                {(showEarlier ? freshersProcesses : freshersProcesses.slice(start)).map((process) => {
              const progress = getProgress(process.id, process.steps.length);
              return (
                <ProcessCard
                  key={process.id}
                  process={process}
                  progress={progress}
                  onNavigate={() => navigate(`/process/${process.id}`)}
                />
              );
            })}
              </>);
            })()}
          </motion.div>
        )}

        {activeTab === "deadlines" && (
          <motion.div key="deadlines" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
            {notifPerm !== "granted" && notifPerm !== "unsupported" && (
              <div className="bg-card border border-primary/20 rounded-xl p-4 flex items-center gap-3">
                <Bell className="w-5 h-5 text-primary flex-shrink-0" />
                <p className="text-xs text-muted-foreground flex-1">
                  {notifPerm === "denied"
                    ? "Reminders are blocked. Allow notifications for this site in your browser settings."
                    : "Get a reminder on this device 2 days before a step is due."}
                </p>
                {notifPerm === "default" && (
                  <button onClick={enableNotifications} className="text-xs px-3 py-1.5 rounded-lg bg-primary text-primary-foreground flex-shrink-0">
                    Turn on
                  </button>
                )}
              </div>
            )}
            {(() => {
              const stepAlerts = dueDates
                .filter((d) => !isStepCompleted(d.process_id, d.step_id))
                .map((d) => {
                  const proc = freshersProcesses.find((p) => p.id === d.process_id);
                  const step = proc?.steps.find((s) => s.id === d.step_id);
                  if (!proc || !step) return null;
                  const today = new Date(); today.setHours(0, 0, 0, 0);
                  const target = new Date(d.due_date + "T00:00:00");
                  const days = Math.ceil((target.getTime() - today.getTime()) / 86400000);
                  return { proc, step, due: d.due_date, days };
                })
                .filter((x): x is NonNullable<typeof x> => x !== null)
                .sort((a, b) => a.days - b.days);

              return (
                <>
                  {stepAlerts.length > 0 && (
                    <>
                      <h2 className="font-display font-bold text-lg text-foreground mb-4">Your Step Deadlines</h2>
                      {stepAlerts.map(({ proc, step, due, days }) => {
                        const overdue = days < 0;
                        const soon = days >= 0 && days <= 3;
                        return (
                          <button
                            key={`${proc.id}-${step.id}`}
                            onClick={() => navigate(`/process/${proc.id}`)}
                            className={`w-full text-left bg-card rounded-xl p-4 border transition-all shadow-card hover:border-primary/30 ${overdue ? "border-destructive/30" : soon ? "border-warning/30" : "border-border"}`}
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex items-start gap-3 min-w-0">
                                <div className={`p-2 rounded-lg flex-shrink-0 ${overdue ? "bg-destructive/10 text-destructive" : soon ? "bg-warning/10 text-warning" : "bg-primary/10 text-primary"}`}>
                                  {overdue || soon ? <AlertTriangle className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                                </div>
                                <div className="min-w-0">
                                  <h3 className="font-medium text-foreground text-sm truncate">Step {step.id}: {step.title}</h3>
                                  <p className="text-xs text-muted-foreground mt-0.5 truncate">{proc.title}</p>
                                </div>
                              </div>
                              <div className="text-right flex-shrink-0">
                                <p className="text-xs font-medium text-foreground">
                                  {new Date(due).toLocaleDateString("en-NG", { month: "short", day: "numeric" })}
                                </p>
                                <p className={`text-xs mt-0.5 font-medium ${overdue ? "text-destructive" : soon ? "text-warning" : "text-muted-foreground"}`}>
                                  {overdue ? `Overdue ${Math.abs(days)}d` : days === 0 ? "Due today" : `${days}d left`}
                                </p>
                              </div>
                            </div>
                          </button>
                        );
                      })}
                      <div className="h-2" />
                    </>
                  )}
                  <h2 className="font-display font-bold text-lg text-foreground mb-4">Upcoming Deadlines</h2>
                </>
              );
            })()}
            {upcomingDeadlineAlerts
              .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
              .map((alert) => {
                const daysLeft = Math.ceil((new Date(alert.date).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
                return (
                  <div key={alert.id} className={`bg-card rounded-xl p-4 border transition-all shadow-card ${alert.urgent ? "border-warning/30" : "border-border"}`}>
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-lg ${alert.urgent ? "bg-warning/10 text-warning" : "bg-primary/10 text-primary"}`}>
                          {alert.urgent ? <AlertTriangle className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                        </div>
                        <div>
                          <h3 className="font-medium text-foreground text-sm">{alert.title}</h3>
                          <p className="text-xs text-muted-foreground mt-0.5">{alert.category}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-medium text-foreground">
                          {new Date(alert.date).toLocaleDateString("en-NG", { month: "short", day: "numeric" })}
                        </p>
                        <p className={`text-xs mt-0.5 ${daysLeft <= 7 ? "text-destructive font-medium" : "text-muted-foreground"}`}>
                          {daysLeft > 0 ? `${daysLeft} days left` : "Past due"}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            {upcomingDeadlineAlerts.length === 0 && (
              <p className="text-sm text-muted-foreground rounded-xl border border-dashed border-border bg-card p-4">
                No current general deadlines are listed. Add a due date inside a task to get a personal alert.
              </p>
            )}
          </motion.div>
        )}

        {activeTab === "documents" && (
          <motion.div key="documents" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-lg text-foreground">Document Checklist</h2>
              <span className="text-sm text-muted-foreground">{checkedCount}/{documentChecklist.length}</span>
            </div>
            <div className="h-2 bg-muted rounded-full mb-5 overflow-hidden">
              <motion.div className="h-full bg-primary rounded-full" initial={{ width: 0 }} animate={{ width: `${(checkedCount / documentChecklist.length) * 100}%` }} transition={{ duration: 0.4 }} />
            </div>
            <div className="space-y-2">
              {documentChecklist.map((doc) => (
                <button key={doc.id} onClick={() => toggle(doc.id)} className={`w-full flex items-center gap-3 p-3.5 rounded-xl border transition-all text-left ${checked[doc.id] ? "border-primary/20 bg-primary/5" : "border-border bg-card hover:border-primary/20"}`}>
                  <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${checked[doc.id] ? "border-primary bg-primary" : "border-muted-foreground/30"}`}>
                    {checked[doc.id] && <CheckCircle className="w-3.5 h-3.5 text-primary-foreground" />}
                  </div>
                  <div className="flex-1">
                    <span className={`text-sm font-medium ${checked[doc.id] ? "text-muted-foreground line-through" : "text-foreground"}`}>{doc.name}</span>
                  </div>
                  {doc.required && <span className="text-[10px] font-medium text-destructive bg-destructive/10 px-1.5 py-0.5 rounded">Required</span>}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === "updates" && (
          <motion.div key="updates" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <CrowdUpdates university={profile.university} faculty={profile.faculty} department={profile.department} />
          </motion.div>
        )}
      </div>
    </div>
  );
};

interface ProcessCardProps {
  process: ProcessGuide;
  progress: number;
  onNavigate: () => void;
}

const ProcessCard = ({ process, progress, onNavigate }: ProcessCardProps) => (
  <button onClick={onNavigate} className="w-full bg-card rounded-xl p-4 border border-border shadow-card hover:shadow-card-hover hover:border-primary/20 transition-all text-left">
    <div className="flex items-center gap-3">
      <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
        {iconMap[process.icon] || <FileText className="w-5 h-5" />}
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-medium text-sm text-foreground truncate">{process.title}</h3>
        <div className="flex items-center gap-2 mt-1.5">
          <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
          <span className="text-xs text-muted-foreground">{progress}%</span>
        </div>
      </div>
      <ChevronRight className="w-4 h-4 text-muted-foreground" />
    </div>
    {process.deadline && (
      <div className="mt-2.5 flex items-center gap-1.5 text-xs text-muted-foreground">
        <Clock className="w-3 h-3" />
        {process.deadline}
      </div>
    )}
  </button>
);

export default Dashboard;
