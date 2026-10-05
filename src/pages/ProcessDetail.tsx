import { useParams, useNavigate, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useGuides } from "@/hooks/useGuides";
import { useStudentProfile } from "@/hooks/useStudentProfile";
import { useProcessTracker } from "@/hooks/useProcessTracker";
import { useStepDueDates } from "@/hooks/useStepDueDates";
import { useAuth } from "@/contexts/AuthContext";
import {
  ArrowLeft,
  CheckCircle,
  Circle,
  MapPin,
  FileText,
  Lightbulb,
  Clock,
  CalendarClock,
  AlertTriangle,
  X,
} from "lucide-react";

const daysBetween = (iso: string) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(iso + "T00:00:00");
  return Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
};

const ProcessDetail = () => {
  const { processId } = useParams<{ processId: string }>();
  const navigate = useNavigate();
  const { loading: authLoading } = useAuth();
  const { isStepCompleted, toggleStep, getProgress, loading: progressLoading } = useProcessTracker();
  const { getDueDate, setDueDate, loading: dueLoading } = useStepDueDates();
  const { profile, loading: profileLoading } = useStudentProfile();
  const { guides, loading: guidesLoading } = useGuides(profile?.university);

  const process = guides.find((p) => p.id === processId);

  if (authLoading || progressLoading || dueLoading || profileLoading || guidesLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  if (!process) {
    return <Navigate to="/dashboard" replace />;
  }

  const progress = getProgress(process.id, process.steps.length);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="gradient-card px-6 pt-8 pb-10 text-primary-foreground">
        <div className="max-w-lg mx-auto">
          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-1.5 text-sm opacity-80 hover:opacity-100 transition-opacity mb-4"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
          <h1 className="text-xl font-display font-bold mb-2">{process.title}</h1>
          {process.deadline && (
            <div className="flex items-center gap-1.5 text-sm opacity-75">
              <Clock className="w-3.5 h-3.5" />
              {process.deadline}
            </div>
          )}
          {/* Progress */}
          <div className="mt-4 flex items-center gap-3">
            <div className="flex-1 h-2 bg-primary-foreground/20 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-primary-foreground rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <span className="text-sm font-medium">{progress}%</span>
          </div>
        </div>
      </header>

      {/* Steps */}
      <div className="max-w-lg mx-auto px-6 py-6 -mt-4">
        <div className="space-y-4">
          {process.steps.map((step, index) => {
            const completed = isStepCompleted(process.id, step.id);
            const dueDate = getDueDate(process.id, step.id);
            const daysLeft = dueDate ? daysBetween(dueDate) : null;
            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                className={`bg-card rounded-xl border p-4 transition-all ${
                  completed ? "border-primary/20 bg-primary/[0.02]" : "border-border"
                } shadow-card`}
              >
                <div className="flex gap-3">
                  <button
                    onClick={() => toggleStep(process.id, step.id)}
                    className="mt-0.5 flex-shrink-0"
                  >
                    {completed ? (
                      <CheckCircle className="w-6 h-6 text-primary" />
                    ) : (
                      <Circle className="w-6 h-6 text-muted-foreground/40" />
                    )}
                  </button>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="text-[10px] font-bold text-primary bg-primary/10 px-1.5 py-0.5 rounded">
                        STEP {step.id}
                      </span>
                      {!completed && daysLeft !== null && (
                        <span
                          className={`inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded ${
                            daysLeft < 0
                              ? "bg-destructive/10 text-destructive"
                              : daysLeft <= 3
                              ? "bg-warning/15 text-warning"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {daysLeft < 0 ? (
                            <>
                              <AlertTriangle className="w-3 h-3" /> Overdue by {Math.abs(daysLeft)}d
                            </>
                          ) : daysLeft === 0 ? (
                            <>
                              <AlertTriangle className="w-3 h-3" /> Due today
                            </>
                          ) : (
                            <>
                              <CalendarClock className="w-3 h-3" /> {daysLeft}d left
                            </>
                          )}
                        </span>
                      )}
                    </div>
                    <h3
                      className={`font-medium text-sm mb-1 ${
                        completed ? "text-muted-foreground line-through" : "text-foreground"
                      }`}
                    >

                      {step.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>

                    {/* Location */}
                    {step.location && (
                      <div className="mt-2.5 flex items-center gap-1.5 text-xs text-info bg-info/10 px-2.5 py-1.5 rounded-lg">
                        <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                        {step.location}
                      </div>
                    )}

                    {/* Documents */}
                    {step.documents && step.documents.length > 0 && (
                      <div className="mt-2.5 space-y-1">
                        <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
                          Documents Needed
                        </p>
                        {step.documents.map((doc) => (
                          <div
                            key={doc}
                            className="flex items-center gap-1.5 text-xs text-foreground"
                          >
                            <FileText className="w-3 h-3 text-muted-foreground" />
                            {doc}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Tips */}
                    {step.tips && step.tips.length > 0 && (
                      <div className="mt-2.5 bg-warning/5 border border-warning/10 rounded-lg p-2.5">
                        {step.tips.map((tip) => (
                          <div
                            key={tip}
                            className="flex items-start gap-1.5 text-xs text-muted-foreground"
                          >
                            <Lightbulb className="w-3 h-3 text-warning flex-shrink-0 mt-0.5" />
                            {tip}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Due date */}
                    <div className="mt-2.5 flex items-center gap-2">
                      <label className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <CalendarClock className="w-3.5 h-3.5" />
                        Due date:
                      </label>
                      <input
                        type="date"
                        value={dueDate || ""}
                        onChange={(e) => setDueDate(process.id, step.id, e.target.value || null)}
                        className="text-xs bg-muted/40 border border-border rounded px-2 py-1 text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                      {dueDate && (
                        <button
                          onClick={() => setDueDate(process.id, step.id, null)}
                          className="text-muted-foreground hover:text-destructive"
                          aria-label="Clear due date"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ProcessDetail;
