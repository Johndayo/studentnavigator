import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { universities, levels } from "@/data/universityData";
import { useStudentProfile } from "@/hooks/useStudentProfile";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import { ChevronRight, MapPin, GraduationCap, BookOpen, Layers, Search, User, Compass, Bell } from "lucide-react";
import { toast } from "sonner";
import heroLogo from "@/assets/hero-logo.png";
import { STAGES, GENERAL } from "@/lib/onboarding";
import { notificationsSupported } from "@/lib/reminders";

type OnboardingStep = "welcome" | "name" | "university" | "faculty" | "department" | "level" | "stage" | "reminders";
const TYPE_FILTERS = [
  { id: "all", label: "All" },
  { id: "federal", label: "Federal" },
  { id: "state", label: "State" },
  { id: "private", label: "Private" },
  { id: "college", label: "Nursing" },
] as const;
const RECENT_KEY = "sn-recent-schools";

const Onboarding = () => {
  const [step, setStep] = useState<OnboardingStep>("welcome");
  const [name, setName] = useState("");
  const [selectedUni, setSelectedUni] = useState("");
  const [selectedFaculty, setSelectedFaculty] = useState("");
  const [selectedDept, setSelectedDept] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("");
  const [stage, setStage] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [requesting, setRequesting] = useState(false);
  const [requestName, setRequestName] = useState("");
  const [saving, setSaving] = useState(false);
  const { setProfile } = useStudentProfile();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) return;
    supabase.from("profiles").select("display_name").eq("user_id", user.id).single()
      .then(({ data }) => { if (data?.display_name) setName((n) => n || data.display_name!); });
  }, [user]);

  const recent: string[] = useMemo(() => {
    try { return JSON.parse(localStorage.getItem(RECENT_KEY) || "[]"); } catch { return []; }
  }, []);

  const uni = universities.find((u) => u.id === selectedUni);
  const faculty = uni?.faculties.find((f) => f.id === selectedFaculty);
  const noFaculties = !!uni && uni.faculties.length === 0;
  const noDepts = !!faculty && faculty.departments.length === 0;

  const uniOptions = useMemo(() => {
    const list = universities.filter((u) => typeFilter === "all" || u.type === typeFilter);
    const rec = recent.map((id) => list.find((u) => u.id === id)).filter(Boolean) as typeof list;
    const rest = list.filter((u) => !recent.includes(u.id));
    return [...rec, ...rest].map((u) => ({ id: u.id, label: u.name, sub: recent.includes(u.id) ? `${u.shortName} • Recent` : u.shortName }));
  }, [typeFilter, recent]);

  const afterUni = () => {
    if (noFaculties) { setSelectedFaculty(GENERAL); setSelectedDept(GENERAL); setStep("level"); }
    else setStep("faculty");
  };
  const afterFaculty = () => {
    if (noDepts) { setSelectedDept(GENERAL); setStep("level"); } else setStep("department");
  };
  const backFromLevel = () => {
    if (noFaculties) setStep("university"); else if (noDepts) setStep("faculty"); else setStep("department");
  };

  const submitSchoolRequest = async () => {
    if (!user || !requestName.trim()) return;
    const { error } = await supabase.from("crowd_updates").insert({
      user_id: user.id,
      university: "school-request",
      title: "School not listed",
      content: `Please add: ${requestName.trim().slice(0, 300)}`,
    });
    if (error) toast.error("Couldn't send your request. Please try again.");
    else { toast.success("Thanks! We'll add your school soon. Pick the closest one for now."); setRequesting(false); setRequestName(""); }
  };

  const handleComplete = async () => {
    setSaving(true);
    await setProfile({
      university: selectedUni,
      faculty: selectedFaculty,
      department: selectedDept,
      level: selectedLevel,
      stage,
      displayName: name.trim().slice(0, 80),
    });
    localStorage.setItem(RECENT_KEY, JSON.stringify([selectedUni, ...recent.filter((r) => r !== selectedUni)].slice(0, 3)));
    setSaving(false);
    setStep("reminders");
  };

  const finish = async (enable: boolean) => {
    if (enable && notificationsSupported()) {
      try { await Notification.requestPermission(); } catch { /* ignore */ }
    }
    navigate("/dashboard");
  };

  const stepOrder: OnboardingStep[] = ["name", "university", "faculty", "department", "level", "stage"];
  const visibleSteps = stepOrder.filter((s) => !(noFaculties && (s === "faculty" || s === "department")) && !(noDepts && s === "department"));
  const currentIndex = visibleSteps.indexOf(step);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {currentIndex >= 0 && (
        <div className="px-6 pt-6">
          <div className="max-w-lg mx-auto">
            <p className="text-xs text-muted-foreground mb-2">Step {currentIndex + 1} of {visibleSteps.length}</p>
            <div className="flex gap-2">
              {visibleSteps.map((s, i) => (
                <div key={s} className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${i <= currentIndex ? "bg-primary" : "bg-muted"}`} />
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="flex-1 flex items-center justify-center p-6">
        <AnimatePresence mode="wait">
          {step === "welcome" && (
            <motion.div key="welcome" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="text-center max-w-md mx-auto">
              <motion.img src={heroLogo} alt="Student Navigator" className="w-28 h-28 mx-auto mb-8" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.2, type: "spring" }} />
              <h1 className="text-4xl font-display font-bold mb-3">
                <span className="text-gradient">Student</span> <span className="text-foreground">Navigator</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-2">Your Digital Guide for Nigerian Universities</p>
              <p className="text-sm text-muted-foreground mb-10 max-w-xs mx-auto">Step-by-step guidance through admission clearance, registration, and every university process.</p>
              <button onClick={() => setStep("name")} className="gradient-hero text-primary-foreground px-8 py-4 rounded-xl font-display font-semibold text-lg shadow-card hover:shadow-card-hover transition-all duration-300 flex items-center gap-2 mx-auto">
                Get Started <ChevronRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}

          {step === "name" && (
            <motion.div key="name" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} className="w-full max-w-md mx-auto">
              <button onClick={() => setStep("welcome")} className="text-muted-foreground text-sm mb-6 hover:text-foreground">← Back</button>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-primary/10 text-primary"><User className="w-6 h-6" /></div>
                <div>
                  <h2 className="text-2xl font-display font-bold text-foreground">What should we call you?</h2>
                  <p className="text-sm text-muted-foreground">We'll use this to greet you</p>
                </div>
              </div>
              <form onSubmit={(e) => { e.preventDefault(); if (name.trim()) setStep("university"); }}>
                <input autoFocus value={name} maxLength={80} onChange={(e) => setName(e.target.value)} placeholder="e.g. Chiamaka"
                  className="w-full px-4 py-3.5 rounded-xl border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
                <button type="submit" disabled={!name.trim()} className="mt-6 w-full gradient-hero text-primary-foreground py-3.5 rounded-xl font-display font-semibold disabled:opacity-40 flex items-center justify-center gap-2">
                  Continue <ChevronRight className="w-4 h-4" />
                </button>
              </form>
            </motion.div>
          )}

          {step === "university" && (
            <SelectionStep
              key="university"
              title="Select Your School"
              subtitle={name ? `Nice to meet you, ${name.split(" ")[0]}` : "Choose your institution"}
              icon={<GraduationCap className="w-6 h-6" />}
              options={uniOptions}
              selected={selectedUni}
              onSelect={(id) => { setSelectedUni(id); setSelectedFaculty(""); setSelectedDept(""); }}
              onNext={afterUni}
              onBack={() => setStep("name")}
              canProceed={!!selectedUni}
              searchable
              header={
                <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
                  {TYPE_FILTERS.map((f) => (
                    <button key={f.id} onClick={() => setTypeFilter(f.id)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border whitespace-nowrap ${typeFilter === f.id ? "bg-primary text-primary-foreground border-primary" : "bg-card text-muted-foreground border-border"}`}>
                      {f.label}
                    </button>
                  ))}
                </div>
              }
              footer={
                requesting ? (
                  <div className="mt-3 flex gap-2">
                    <input value={requestName} maxLength={300} onChange={(e) => setRequestName(e.target.value)} placeholder="Your school's full name"
                      className="flex-1 px-3 py-2 rounded-xl border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
                    <button onClick={submitSchoolRequest} disabled={!requestName.trim()} className="px-3 py-2 rounded-xl bg-primary text-primary-foreground text-sm disabled:opacity-40">Send</button>
                  </div>
                ) : (
                  <button onClick={() => setRequesting(true)} className="mt-3 text-sm text-primary hover:underline">My school isn't listed</button>
                )
              }
            />
          )}

          {step === "faculty" && uni && (
            <SelectionStep key="faculty" title="Select Your Faculty" subtitle={uni.shortName} icon={<BookOpen className="w-6 h-6" />}
              options={uni.faculties.map((f) => ({ id: f.id, label: f.name }))} selected={selectedFaculty}
              onSelect={(id) => { setSelectedFaculty(id); setSelectedDept(""); }}
              onNext={afterFaculty} onBack={() => setStep("university")} canProceed={!!selectedFaculty} />
          )}

          {step === "department" && faculty && (
            <SelectionStep key="department" title="Select Your Department" subtitle={faculty.name} icon={<Layers className="w-6 h-6" />}
              options={faculty.departments.map((d) => ({ id: d.id, label: d.name }))} selected={selectedDept}
              onSelect={setSelectedDept} onNext={() => setStep("level")} onBack={() => setStep("faculty")} canProceed={!!selectedDept} />
          )}

          {step === "level" && (
            <SelectionStep key="level" title="Select Your Level" subtitle="What year are you in?" icon={<Layers className="w-6 h-6" />}
              options={levels.map((l) => ({ id: l, label: l }))} selected={selectedLevel} onSelect={setSelectedLevel}
              onNext={() => setStep("stage")} onBack={backFromLevel} canProceed={!!selectedLevel} />
          )}

          {step === "stage" && (
            <SelectionStep key="stage" title="Where are you right now?" subtitle="We'll start you on the tasks that matter now" icon={<Compass className="w-6 h-6" />}
              options={STAGES.map((s) => ({ id: s.id, label: s.label, sub: s.sub }))} selected={stage} onSelect={setStage}
              onNext={handleComplete} onBack={() => setStep("level")} canProceed={!!stage && !saving} nextLabel={saving ? "Saving..." : "Continue"} />
          )}

          {step === "reminders" && (
            <motion.div key="reminders" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-md mx-auto">
              <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-primary/10 text-primary flex items-center justify-center"><Bell className="w-8 h-8" /></div>
              <h2 className="text-2xl font-display font-bold text-foreground mb-2">You're all set{name ? `, ${name.split(" ")[0]}` : ""}!</h2>
              <p className="text-muted-foreground mb-8">Want a reminder on this device 2 days before a step is due? Missing deadlines is the #1 problem for freshers.</p>
              {notificationsSupported() ? (
                <>
                  <button onClick={() => finish(true)} className="w-full gradient-hero text-primary-foreground py-3.5 rounded-xl font-display font-semibold">Yes, remind me</button>
                  <button onClick={() => finish(false)} className="mt-3 w-full py-3 text-sm text-muted-foreground hover:text-foreground">Not now</button>
                </>
              ) : (
                <button onClick={() => finish(false)} className="w-full gradient-hero text-primary-foreground py-3.5 rounded-xl font-display font-semibold">Start Navigating</button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

interface SelectionOption {
  id: string;
  label: string;
  sub?: string;
}

interface SelectionStepProps {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  options: SelectionOption[];
  selected: string;
  onSelect: (id: string) => void;
  onNext: () => void;
  onBack: () => void;
  canProceed: boolean;
  nextLabel?: string;
  searchable?: boolean;
  header?: React.ReactNode;
  footer?: React.ReactNode;
}

const SelectionStep = ({
  title,
  subtitle,
  icon,
  options,
  selected,
  onSelect,
  onNext,
  onBack,
  canProceed,
  nextLabel = "Continue",
  searchable = false,
  header,
  footer,
}: SelectionStepProps) => {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    if (!search.trim()) return options;
    const q = search.toLowerCase();
    return options.filter(
      (o) => o.label.toLowerCase().includes(q) || o.sub?.toLowerCase().includes(q)
    );
  }, [options, search]);

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-md mx-auto"
    >
      <button onClick={onBack} className="text-muted-foreground text-sm mb-6 hover:text-foreground transition-colors">
        ← Back
      </button>
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2 rounded-lg bg-primary/10 text-primary">{icon}</div>
        <div>
          <h2 className="text-2xl font-display font-bold text-foreground">{title}</h2>
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        </div>
      </div>
      {header}
      {searchable && (
        <div className="mt-4 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search institutions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground"
          />
        </div>
      )}
      <div className="mt-4 space-y-2 max-h-[45vh] overflow-y-auto pr-1">
        {filtered.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-6">No results found</p>
        )}
        {filtered.map((opt) => (
          <button
            key={opt.id}
            onClick={() => onSelect(opt.id)}
            className={`w-full text-left px-4 py-3.5 rounded-xl border transition-all duration-200 ${
              selected === opt.id
                ? "border-primary bg-primary/5 shadow-card"
                : "border-border bg-card hover:border-primary/30 hover:bg-muted/50"
            }`}
          >
            <span className="font-medium text-foreground">{opt.label}</span>
            {opt.sub && <span className="ml-2 text-sm text-muted-foreground">{opt.sub}</span>}
          </button>
        ))}
      </div>
      {footer}
      <button
        onClick={onNext}
        disabled={!canProceed}
        className="mt-6 w-full gradient-hero text-primary-foreground py-3.5 rounded-xl font-display font-semibold text-base disabled:opacity-40 disabled:cursor-not-allowed transition-all hover:shadow-card-hover flex items-center justify-center gap-2"
      >
        {nextLabel} <ChevronRight className="w-4 h-4" />
      </button>
    </motion.div>
  );
};

export default Onboarding;
