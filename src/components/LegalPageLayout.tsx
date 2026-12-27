import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import heroLogo from "@/assets/hero-logo.png";

interface LegalPageLayoutProps {
  title: string;
  children: ReactNode;
}

const LegalPageLayout = ({ title, children }: LegalPageLayoutProps) => (
  <div className="min-h-screen bg-background">
    <header className="gradient-card px-6 py-5 text-primary-foreground">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3">
          <img src={heroLogo} alt="" className="h-10 w-10" />
          <span className="font-display font-bold">Student Navigator</span>
        </Link>
        <Link to="/" className="text-sm opacity-85 transition-opacity hover:opacity-100">
          Back to home
        </Link>
      </div>
    </header>

    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <article className="rounded-2xl border border-border bg-card p-6 shadow-card sm:p-10">
        <p className="mb-2 text-sm font-medium text-primary">Student Navigator</p>
        <h1 className="mb-2 text-3xl font-display font-bold text-foreground">{title}</h1>
        <p className="mb-8 text-sm text-muted-foreground">Effective December 27, 2026</p>
        <div className="space-y-7 text-sm leading-7 text-muted-foreground [&_h2]:mb-2 [&_h2]:text-lg [&_h2]:font-display [&_h2]:font-bold [&_h2]:text-foreground [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-1">
          {children}
        </div>
      </article>
      <footer className="flex justify-center gap-5 py-8 text-xs text-muted-foreground">
        <Link to="/privacy" className="hover:text-foreground">Privacy Policy</Link>
        <Link to="/terms" className="hover:text-foreground">Terms of Service</Link>
      </footer>
    </main>
  </div>
);

export default LegalPageLayout;
