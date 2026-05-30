import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { universities, levels } from "@/data/universityData";
import { useStudentProfile } from "@/hooks/useStudentProfile";
import { useNavigate } from "react-router-dom";
import { ChevronRight, MapPin, GraduationCap, BookOpen, Layers, Search } from "lucide-react";
import heroLogo from "@/assets/hero-logo.png";

type OnboardingStep = "welcome" | "university" | "faculty" | "department" | "level";

const Onboarding = () => {
  const [step, setStep] = useState<OnboardingStep>("welcome");
  const [selectedUni, setSelectedUni] = useState("");
  const [selectedFaculty, setSelectedFaculty] = useState("");
  const [selectedDept, setSelectedDept] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("");
  const { setProfile } = useStudentProfile();
  const navigate = useNavigate();

  const uni = universities.find((u) => u.id === selectedUni);
  const faculty = uni?.faculties.find((f) => f.id === selectedFaculty);

  const handleComplete = async () => {
    await setProfile({
      university: selectedUni,
      faculty: selectedFaculty,
      department: selectedDept,
      level: selectedLevel,
    });
    navigate("/dashboard");
  };


  const stepConfig = {
    welcome: { title: "Welcome", icon: MapPin },
    university: { title: "University", icon: GraduationCap },
    faculty: { title: "Faculty", icon: BookOpen },
    department: { title: "Department", icon: Layers },
    level: { title: "Level", icon: Layers },
  };

  const stepOrder: OnboardingStep[] = ["welcome", "university", "faculty", "department", "level"];
  const currentIndex = stepOrder.indexOf(step);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Progress */}
      {step !== "welcome" && (
        <div className="px-6 pt-6">
          <div className="flex gap-2 max-w-lg mx-auto">
            {stepOrder.slice(1).map((s, i) => (
              <div
                key={s}
                className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                  i < currentIndex ? "bg-primary" : i === currentIndex - 1 ? "bg-primary" : "bg-muted"
                }`}
              />
            ))}
          </div>
        </div>
      )}

      <div className="flex-1 flex items-center justify-center p-6">
        <AnimatePresence mode="wait">
          {step === "welcome" && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center max-w-md mx-auto"
            >
              <motion.img
                src={heroLogo}
                alt="Student Navigator"
                className="w-28 h-28 mx-auto mb-8"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
              />
              <h1 className="text-4xl font-display font-bold mb-3">
                <span className="text-gradient">Student</span>{" "}
                <span className="text-foreground">Navigator</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-2">
                Your Digital Guide for Nigerian Universities
              </p>
              <p className="text-sm text-muted-foreground mb-10 max-w-xs mx-auto">
                Step-by-step guidance through admission clearance, registration, and every university process.
              </p>
              <button
                onClick={() => setStep("university")}
                className="gradient-hero text-primary-foreground px-8 py-4 rounded-xl font-display font-semibold text-lg shadow-card hover:shadow-card-hover transition-all duration-300 flex items-center gap-2 mx-auto"
              >
                Get Started <ChevronRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}

          {step === "university" && (
            <SelectionStep
              key="university"
              title="Select Your University"
              subtitle="Choose your institution"
              icon={<GraduationCap className="w-6 h-6" />}
              options={universities.map((u) => ({ id: u.id, label: u.name, sub: u.shortName }))}
              selected={selectedUni}
              onSelect={(id) => {
                setSelectedUni(id);
                setSelectedFaculty("");
                setSelectedDept("");
              }}
              onNext={() => setStep("faculty")}
              onBack={() => setStep("welcome")}
              canProceed={!!selectedUni}
              searchable
            />
          )}

          {step === "faculty" && uni && (
            <SelectionStep
              key="faculty"
              title="Select Your Faculty"
              subtitle={uni.shortName}
              icon={<BookOpen className="w-6 h-6" />}
              options={uni.faculties.map((f) => ({ id: f.id, label: f.name }))}
              selected={selectedFaculty}
              onSelect={(id) => {
                setSelectedFaculty(id);
                setSelectedDept("");
              }}
              onNext={() => setStep("department")}
              onBack={() => setStep("university")}
              canProceed={!!selectedFaculty}
            />
          )}

          {step === "department" && faculty && (
            <SelectionStep
              key="department"
              title="Select Your Department"
              subtitle={faculty.name}
              icon={<Layers className="w-6 h-6" />}
              options={faculty.departments.map((d) => ({ id: d.id, label: d.name }))}
              selected={selectedDept}
              onSelect={setSelectedDept}
              onNext={() => setStep("level")}
              onBack={() => setStep("faculty")}
              canProceed={!!selectedDept}
            />
          )}

          {step === "level" && (
            <SelectionStep
              key="level"
              title="Select Your Level"
              subtitle="What year are you in?"
              icon={<Layers className="w-6 h-6" />}
              options={levels.map((l) => ({ id: l, label: l }))}
              selected={selectedLevel}
              onSelect={setSelectedLevel}
              onNext={handleComplete}
              onBack={() => setStep("department")}
              canProceed={!!selectedLevel}
              nextLabel="Start Navigating"
            />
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
