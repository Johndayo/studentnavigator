import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useStudentProfile } from "@/hooks/useStudentProfile";
import { useProcessTracker } from "@/hooks/useProcessTracker";
import { useDocumentChecklist } from "@/hooks/useDocumentChecklist";
import {
  universities,
  freshersProcesses,
  deadlineAlerts,
  documentChecklist,
} from "@/data/universityData";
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
} from "lucide-react";
import heroLogo from "@/assets/hero-logo.png";

const iconMap: Record<string, React.ReactNode> = {
  CheckCircle: <CheckCircle className="w-5 h-5" />,
  CreditCard: <CreditCard className="w-5 h-5" />,
  Building: <Building className="w-5 h-5" />,
  GraduationCap: <GraduationCap className="w-5 h-5" />,
  BookOpen: <BookOpen className="w-5 h-5" />,
  ClipboardList: <ClipboardList className="w-5 h-5" />,
};

type Tab = "tasks" | "deadlines" | "documents";

const Dashboard = () => {
  const { profile, clearProfile } = useStudentProfile();
  const { getProgress } = useProcessTracker();
  const { checked, toggle } = useDocumentChecklist();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>("tasks");
  const [expandedProcess, setExpandedProcess] = useState<string | null>(null);

  if (!profile) {
    navigate("/");
    return null;
  }

  const uni = universities.find((u) => u.id === profile.university);
  const faculty = uni?.faculties.find((f) => f.id === profile.faculty);
  const dept = faculty?.departments.find((d) => d.id === profile.department);

  const checkedCount = documentChecklist.filter((d) => checked[d.id]).length;

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: "tasks", label: "Tasks", icon: <ClipboardList className="w-4 h-4" /> },
    { id: "deadlines", label: "Deadlines", icon: <Bell className="w-4 h-4" /> },
    { id: "documents", label: "Documents", icon: <CheckSquare className="w-4 h-4" /> },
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
            <button
              onClick={() => {
                clearProfile();
                navigate("/");
              }}
              className="p-2 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-sm opacity-75 mb-1">Welcome to</p>
            <h1 className="text-2xl font-display font-bold mb-1">{uni?.shortName || "University"}</h1>
            <div className="flex items-center gap-2 text-sm opacity-80">
              <MapPin className="w-3.5 h-3.5" />
              <span>
                {dept?.name} • {faculty?.name}
              </span>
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
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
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
          <motion.div
            key="tasks"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3"
          >
            <h2 className="font-display font-bold text-lg text-foreground mb-4">
              Your Clearance Tasks
            </h2>
            {freshersProcesses.map((process) => {
              const progress = getProgress(process.id, process.steps.length);
              const isExpanded = expandedProcess === process.id;
              return (
                <ProcessCard
                  key={process.id}
                  process={process}
                  progress={progress}
                  isExpanded={isExpanded}
                  onToggle={() =>
                    setExpandedProcess(isExpanded ? null : process.id)
                  }
                  onNavigate={() => navigate(`/process/${process.id}`)}
                />
              );
            })}
          </motion.div>
        )}

        {activeTab === "deadlines" && (
          <motion.div
            key="deadlines"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3"
          >
            <h2 className="font-display font-bold text-lg text-foreground mb-4">
              Upcoming Deadlines
            </h2>
            {deadlineAlerts
              .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
              .map((alert) => {
                const daysLeft = Math.ceil(
                  (new Date(alert.date).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
                );
                return (
                  <div
                    key={alert.id}
                    className={`bg-card rounded-xl p-4 border transition-all shadow-card ${
                      alert.urgent ? "border-warning/30" : "border-border"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <div
                          className={`p-2 rounded-lg ${
                            alert.urgent ? "bg-warning/10 text-warning" : "bg-primary/10 text-primary"
                          }`}
                        >
                          {alert.urgent ? (
                            <AlertTriangle className="w-4 h-4" />
                          ) : (
                            <Clock className="w-4 h-4" />
                          )}
                        </div>
                        <div>
                          <h3 className="font-medium text-foreground text-sm">{alert.title}</h3>
                          <p className="text-xs text-muted-foreground mt-0.5">{alert.category}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-medium text-foreground">
                          {new Date(alert.date).toLocaleDateString("en-NG", {
                            month: "short",
                            day: "numeric",
                          })}
                        </p>
                        <p
                          className={`text-xs mt-0.5 ${
                            daysLeft <= 7 ? "text-destructive font-medium" : "text-muted-foreground"
                          }`}
                        >
                          {daysLeft > 0 ? `${daysLeft} days left` : "Past due"}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
          </motion.div>
        )}

        {activeTab === "documents" && (
          <motion.div
            key="documents"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-lg text-foreground">
                Document Checklist
              </h2>
              <span className="text-sm text-muted-foreground">
                {checkedCount}/{documentChecklist.length}
              </span>
            </div>
            {/* Progress bar */}
            <div className="h-2 bg-muted rounded-full mb-5 overflow-hidden">
              <motion.div
                className="h-full bg-primary rounded-full"
                initial={{ width: 0 }}
                animate={{
                  width: `${(checkedCount / documentChecklist.length) * 100}%`,
                }}
                transition={{ duration: 0.4 }}
              />
            </div>
            <div className="space-y-2">
              {documentChecklist.map((doc) => (
                <button
                  key={doc.id}
                  onClick={() => toggle(doc.id)}
                  className={`w-full flex items-center gap-3 p-3.5 rounded-xl border transition-all text-left ${
                    checked[doc.id]
                      ? "border-primary/20 bg-primary/5"
                      : "border-border bg-card hover:border-primary/20"
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${
                      checked[doc.id]
                        ? "border-primary bg-primary"
                        : "border-muted-foreground/30"
                    }`}
                  >
                    {checked[doc.id] && <CheckCircle className="w-3.5 h-3.5 text-primary-foreground" />}
                  </div>
                  <div className="flex-1">
                    <span
                      className={`text-sm font-medium ${
                        checked[doc.id] ? "text-muted-foreground line-through" : "text-foreground"
                      }`}
                    >
                      {doc.name}
                    </span>
                  </div>
                  {doc.required && (
                    <span className="text-[10px] font-medium text-destructive bg-destructive/10 px-1.5 py-0.5 rounded">
                      Required
                    </span>
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

interface ProcessCardProps {
  process: (typeof freshersProcesses)[0];
  progress: number;
  isExpanded: boolean;
  onToggle: () => void;
  onNavigate: () => void;
}

const ProcessCard = ({ process, progress, onNavigate }: ProcessCardProps) => (
  <button
    onClick={onNavigate}
    className="w-full bg-card rounded-xl p-4 border border-border shadow-card hover:shadow-card-hover hover:border-primary/20 transition-all text-left"
  >
    <div className="flex items-center gap-3">
      <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
        {iconMap[process.icon] || <FileText className="w-5 h-5" />}
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-medium text-sm text-foreground truncate">{process.title}</h3>
        <div className="flex items-center gap-2 mt-1.5">
          <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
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
