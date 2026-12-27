import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Eye, EyeOff } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import heroLogo from "@/assets/hero-logo.png";
import { supabase } from "@/lib/supabase";

type AuthMode = "login" | "signup";
type AuthMethod = "email" | "phone";
type LoadingAction = "email" | "phone" | "google" | null;

const getErrorMessage = (error: unknown) =>
  error instanceof Error ? error.message : "Something went wrong. Please try again.";

const Auth = () => {
  const [searchParams] = useSearchParams();
  const [mode, setMode] = useState<AuthMode>(() =>
    searchParams.get("mode") === "signup" ? "signup" : "login"
  );
  const [method, setMethod] = useState<AuthMethod>("email");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState<LoadingAction>(null);
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleEmailAuth = async () => {
    setLoading("email");
    setErrorMessage("");
    setSuccessMessage("");
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName },
            emailRedirectTo: window.location.origin,
          },
        });
        if (error) throw error;
        setSuccessMessage("Account created. Check your email to confirm your account.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    } finally {
      setLoading(null);
    }
  };

  const handlePhoneAuth = async () => {
    setLoading("phone");
    setErrorMessage("");
    setSuccessMessage("");
    try {
      if (!otpSent) {
        const { error } = mode === "signup"
          ? await supabase.auth.signUp({
              phone,
              password,
              options: { data: { full_name: fullName } },
            })
          : await supabase.auth.signInWithOtp({ phone });
        if (error) throw error;
        setOtpSent(true);
        setSuccessMessage("Verification code sent to your phone.");
      } else {
        const { error } = await supabase.auth.verifyOtp({ phone, token: otp, type: "sms" });
        if (error) throw error;
      }
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    } finally {
      setLoading(null);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading("google");
    setErrorMessage("");
    setSuccessMessage("");
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: window.location.origin },
      });
      if (error) throw error;
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
      setLoading(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (method === "email") {
      void handleEmailAuth();
    } else {
      void handlePhoneAuth();
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm"
      >
        <div className="text-center mb-8">
          <img src={heroLogo} alt="Student Navigator" className="w-16 h-16 mx-auto mb-4" />
          <h1 className="text-2xl font-display font-bold">
            <span className="text-gradient">Student</span>{" "}
            <span className="text-foreground">Navigator</span>
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {mode === "login" ? "Welcome back!" : "Create your account"}
          </p>
        </div>

        <button
          type="button"
          onClick={() => void handleGoogleSignIn()}
          disabled={loading !== null}
          className="w-full flex items-center justify-center gap-3 bg-card border border-border rounded-xl py-3 font-medium text-sm text-foreground hover:bg-muted/50 transition-colors mb-4 disabled:opacity-50"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          {loading === "google" ? "Connecting..." : "Continue with Google"}
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1 h-px bg-border" />
          <span className="text-xs text-muted-foreground">or</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        <div className="flex gap-1 bg-muted rounded-lg p-1 mb-4">
          <button
            type="button"
            disabled={loading !== null}
            onClick={() => { setMethod("email"); setOtpSent(false); setErrorMessage(""); }}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-md text-sm font-medium transition-all ${
              method === "email" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"
            }`}
          >
            <Mail className="w-4 h-4" /> Email
          </button>
          <button
            type="button"
            disabled={loading !== null}
            onClick={() => { setMethod("phone"); setOtpSent(false); setErrorMessage(""); }}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-md text-sm font-medium transition-all ${
              method === "phone" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"
            }`}
          >
            <Phone className="w-4 h-4" /> Phone
          </button>
        </div>

        {errorMessage && (
          <p role="alert" className="mb-3 rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {errorMessage}
          </p>
        )}
        {successMessage && (
          <p role="status" className="mb-3 rounded-lg bg-primary/10 px-3 py-2 text-sm text-foreground">
            {successMessage}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          {mode === "signup" && (
            <input
              type="text"
              placeholder="Full Name"
              aria-label="Full Name"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              required
            />
          )}

          {method === "email" ? (
            <input
              type="email"
              placeholder="Email address"
              aria-label="Email address"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              required
            />
          ) : (
            <input
              type="tel"
              placeholder="+234 phone number"
              aria-label="Phone number"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              required
            />
          )}

          {(method === "email" || (mode === "signup" && !otpSent)) && (
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                aria-label="Password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring pr-12"
                required
                minLength={6}
              />
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          )}

          {method === "phone" && otpSent && (
            <input
              type="text"
              placeholder="Enter OTP"
              aria-label="Verification code"
              value={otp}
              onChange={(event) => setOtp(event.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-center tracking-widest"
              required
              maxLength={6}
            />
          )}

          <button
            type="submit"
            disabled={loading !== null}
            className="w-full gradient-hero text-primary-foreground py-3.5 rounded-xl font-display font-semibold text-sm disabled:opacity-50 transition-all hover:shadow-card-hover"
          >
            {loading === "email" || loading === "phone"
              ? "Please wait..."
              : otpSent
                ? "Verify OTP"
                : mode === "login"
                  ? "Sign In"
                  : "Create Account"}
          </button>
        </form>

        <p className="text-center text-sm text-muted-foreground mt-6">
          {mode === "login" ? "Don't have an account? " : "Already have an account? "}
          <button
            type="button"
            disabled={loading !== null}
            onClick={() => {
              setMode(mode === "login" ? "signup" : "login");
              setOtpSent(false);
              setErrorMessage("");
              setSuccessMessage("");
            }}
            className="text-primary font-medium hover:underline"
          >
            {mode === "login" ? "Sign Up" : "Sign In"}
          </button>
        </p>
      </motion.div>
      <footer className="mt-8 flex items-center gap-4 text-xs text-muted-foreground">
        <Link to="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link>
        <span aria-hidden="true">·</span>
        <Link to="/terms" className="hover:text-foreground transition-colors">Terms of Service</Link>
      </footer>
    </div>
  );
};

export default Auth;
