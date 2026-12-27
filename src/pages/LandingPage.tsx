import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bell,
  BookOpenCheck,
  Check,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  GraduationCap,
  Menu,
  MapPin,
  X,
} from "lucide-react";
import heroLogo from "@/assets/hero-logo.png";
import { documentChecklist } from "@/data/universityData";

const steps = [
  {
    number: "01",
    title: "Choose your school",
    description: "Select your university, faculty, department, level, and where you are in the process.",
    icon: GraduationCap,
  },
  {
    number: "02",
    title: "Follow your guide",
    description: "Work through practical clearance and registration steps with the documents each step needs.",
    icon: BookOpenCheck,
  },
  {
    number: "03",
    title: "Track your progress",
    description: "Check off documents, mark steps complete, and set due dates for the work ahead.",
    icon: ClipboardCheck,
  },
];

const features = [
  {
    title: "School-specific guides",
    description: "Guidance is tailored to your institution, with published school guides and general fallback guides.",
    icon: MapPin,
  },
  {
    title: "Document checklist",
    description: "Keep key clearance documents like your JAMB admission letter and O'Level results in view.",
    icon: FileCheck2,
  },
  {
    title: "Progress and reminders",
    description: "Save completed steps, set due dates, and optionally receive reminders in your browser.",
    icon: Bell,
  },
];

const LandingPage = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <header className="border-b border-border/70 bg-background/95">
        <div className="mx-auto flex max-w-6xl flex-nowrap items-center justify-between gap-2 px-4 py-3 sm:px-6 sm:py-4">
          <Link to="/" className="flex min-w-0 shrink items-center gap-1.5 sm:gap-2.5" aria-label="Student Navigator home">
            <img src={heroLogo} alt="" className="h-8 w-8 shrink-0 sm:h-9 sm:w-9" />
            <span className="whitespace-nowrap font-display text-xs font-bold text-foreground sm:text-base">
              <span className="text-gradient">Student</span> Navigator
            </span>
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
            <a href="#how-it-works" className="transition-colors hover:text-foreground">How It Works</a>
            <a href="#features" className="transition-colors hover:text-foreground">Features</a>
          </nav>

          <div className="hidden shrink-0 items-center gap-3 md:flex">
            <Link to="/auth" className="inline-flex min-h-11 items-center whitespace-nowrap text-sm font-medium text-foreground transition-colors hover:text-primary">
              Sign In
            </Link>
            <Link
              to="/auth?mode=signup"
              className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-lg gradient-hero px-4 text-sm font-semibold text-primary-foreground shadow-card transition-shadow hover:shadow-card-hover"
            >
              Get Started
            </Link>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:bg-muted md:hidden"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div id="mobile-navigation" className="border-t border-border/70 px-4 py-3 md:hidden">
            <nav aria-label="Mobile navigation" className="mx-auto flex max-w-6xl flex-col gap-1 text-sm">
              <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="inline-flex min-h-11 items-center rounded-lg px-3 text-muted-foreground hover:bg-muted hover:text-foreground">
                How It Works
              </a>
              <a href="#features" onClick={() => setMobileMenuOpen(false)} className="inline-flex min-h-11 items-center rounded-lg px-3 text-muted-foreground hover:bg-muted hover:text-foreground">
                Features
              </a>
              <div className="mt-2 grid grid-cols-2 gap-2 border-t border-border/70 pt-3">
                <Link to="/auth" onClick={() => setMobileMenuOpen(false)} className="inline-flex min-h-11 items-center justify-center rounded-lg border border-border font-medium text-foreground">
                  Sign In
                </Link>
                <Link to="/auth?mode=signup" onClick={() => setMobileMenuOpen(false)} className="inline-flex min-h-11 items-center justify-center rounded-lg gradient-hero px-3 font-semibold text-primary-foreground">
                  Get Started
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      <main>
        <section className="overflow-hidden px-4 pb-12 pt-10 sm:px-6 sm:pb-24 sm:pt-20">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-9 sm:gap-12 lg:flex-row lg:gap-16">
          <div className="mx-auto w-full max-w-xl text-center lg:mx-0 lg:flex-1 lg:text-left">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-3 py-1.5 text-xs font-semibold text-primary sm:mb-5">
              <GraduationCap className="h-4 w-4" />
              Your fresher journey, made clearer
            </div>
            <h1 className="font-display text-3xl font-bold leading-tight text-foreground sm:text-5xl lg:text-6xl">
              Start university with a{" "}
              <span className="text-gradient">clear path</span>
              {" "}to clearance.
            </h1>
            <p className="mx-auto mt-4 max-w-lg text-base leading-7 text-muted-foreground sm:mt-5 sm:text-lg lg:mx-0">
              Know what to do next. Get step-by-step guidance for admission clearance,
              registration, and settling into campus life.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:mt-8 sm:flex-row lg:justify-start">
              <Link
                to="/auth?mode=signup"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl gradient-hero px-6 py-3 font-display font-semibold text-primary-foreground shadow-card transition-shadow hover:shadow-card-hover sm:w-auto sm:py-3.5"
              >
                Get started <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-border bg-card px-6 py-3 font-medium text-foreground transition-colors hover:bg-muted sm:w-auto sm:py-3.5"
              >
                See how it works
              </a>
            </div>
            <p className="mt-5 text-xs text-muted-foreground">
              Built for Nigerian university students. Your next step, made clearer.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-lg lg:flex-1">
            <div aria-hidden="true" className="absolute -inset-5 rounded-[2rem] bg-primary/5 blur-2xl" />
            <div className="relative rounded-2xl border border-border bg-card p-4 shadow-card sm:p-6">
              <div className="mb-6 flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Your clearance snapshot</p>
                  <h2 className="mt-1 font-display text-xl font-bold text-foreground">Admission clearance</h2>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" /> Step-by-step fresher guide
                  </p>
                </div>
                <span className="shrink-0 rounded-lg bg-primary/10 px-2.5 py-1.5 text-xs font-semibold text-primary">
                  Example
                </span>
              </div>

              <div className="mb-6 rounded-xl bg-muted/70 p-4">
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-medium text-foreground">Documents ready</span>
                  <span className="font-semibold text-primary">2 of {documentChecklist.length}</span>
                </div>
                <div
                  role="progressbar"
                  aria-label="Example document checklist progress"
                  aria-valuemin={0}
                  aria-valuemax={documentChecklist.length}
                  aria-valuenow={2}
                  className="h-2 overflow-hidden rounded-full bg-border"
                >
                  <div className="h-full rounded-full gradient-card" style={{ width: `${(2 / documentChecklist.length) * 100}%` }} />
                </div>
              </div>

              <ul className="space-y-2.5" aria-label="Example clearance documents">
                {documentChecklist.slice(0, 4).map((document, index) => {
                  const complete = index < 2;
                  return (
                    <li key={document.id} className="flex items-center gap-3 rounded-xl border border-border/80 px-3 py-3">
                      <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${complete ? "bg-primary text-primary-foreground" : "border border-border text-transparent"}`}>
                        {complete && <Check className="h-3 w-3" />}
                      </span>
                      <span className={`min-w-0 flex-1 text-sm ${complete ? "text-muted-foreground line-through" : "font-medium text-foreground"}`}>
                        {document.name}
                      </span>
                      {complete && <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />}
                    </li>
                  );
                })}
              </ul>
              <p className="mt-4 text-center text-xs text-muted-foreground">
                A sample preview — your checklist is tailored as you set up your profile.
              </p>
            </div>
            <div className="relative mt-3 flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 shadow-card md:absolute md:-bottom-5 md:-left-3 md:mt-0">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary/20 text-foreground">
                <ClipboardCheck className="h-4 w-4" />
              </span>
              <span className="text-xs font-semibold text-foreground">One step at a time</span>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-8 border-y border-border/70 bg-card px-4 py-12 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
            <p className="text-sm font-semibold text-primary">How it works</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-foreground sm:text-4xl">
              From admission to your next step
            </h2>
            <p className="mt-3 text-muted-foreground">
              Get set up once, then use a clear guide to make progress at your own pace.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {steps.map(({ number, title, description, icon: Icon }) => (
              <article key={number} className="rounded-2xl border border-border bg-background p-6">
                <div className="mb-5 flex items-center justify-between">
                  <span className="font-display text-sm font-bold text-primary">{number}</span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="scroll-mt-8 px-4 py-12 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
            <p className="text-sm font-semibold text-primary">Made for student life</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-foreground sm:text-4xl">
              The right details, all in one place
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {features.map(({ title, description, icon: Icon }) => (
              <article key={title} className="rounded-2xl border border-border bg-card p-6 shadow-card">
                <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-bold text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-12 sm:px-6 sm:pb-20">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 rounded-2xl gradient-card px-6 py-9 text-center text-primary-foreground sm:flex-row sm:px-10 sm:text-left">
          <div>
            <h2 className="font-display text-2xl font-bold">Your next step starts here.</h2>
            <p className="mt-1 text-sm opacity-80">Build your guide around your school and where you are now.</p>
          </div>
          <Link
            to="/auth?mode=signup"
            className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-primary-foreground px-5 py-3 font-semibold text-primary transition-opacity hover:opacity-90 sm:w-auto"
          >
            Get started <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>

    <footer className="border-t border-border bg-card px-4 py-5 sm:px-6 sm:py-7">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <Link to="/" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-foreground">
          <img src={heroLogo} alt="" className="h-7 w-7" />
          Student Navigator
        </Link>
        <p className="text-xs text-muted-foreground">
          Need help? <a className="inline-flex min-h-11 items-center text-primary hover:underline" href="mailto:johnstephenosu@gmail.com">Contact support</a>
        </p>
        <nav aria-label="Legal links" className="flex w-full flex-col items-stretch gap-1 text-xs text-muted-foreground sm:w-auto sm:flex-row sm:items-center sm:gap-2">
          <Link to="/privacy" className="inline-flex min-h-11 w-full items-center justify-center px-2 hover:text-foreground sm:w-auto">Privacy</Link>
          <Link to="/terms" className="inline-flex min-h-11 w-full items-center justify-center px-2 hover:text-foreground sm:w-auto">Terms</Link>
        </nav>
      </div>
      </footer>
    </div>
  );
};

export default LandingPage;
