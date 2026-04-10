import { GlassCard } from "@/components/ui/GlassCard";
import { GradientButton } from "@/components/ui/GradientButton";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import { BookOpen, Eye, EyeOff, Lock, Mail, User } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { SiGithub } from "react-icons/si";

type Mode = "login" | "signup";

interface FormState {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  rememberMe: boolean;
  agreeTerms: boolean;
}

interface FieldErrors {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  agreeTerms?: string;
}

const FloatingShape = ({
  className,
}: {
  className?: string;
}) => (
  <div
    aria-hidden="true"
    className={cn("absolute rounded-full pointer-events-none", className)}
  />
);

export function LoginPage() {
  const [mode, setMode] = useState<Mode>("login");
  const [showPw, setShowPw] = useState(false);
  const [showConfirmPw, setShowConfirmPw] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    rememberMe: false,
    agreeTerms: false,
  });

  const update =
    (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement>) => {
      const value =
        e.target.type === "checkbox" ? e.target.checked : e.target.value;
      setForm((prev) => ({ ...prev, [field]: value }));
      // Clear error on change
      if (errors[field as keyof FieldErrors]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    };

  const validate = (): boolean => {
    const next: FieldErrors = {};
    if (mode === "signup" && !form.name.trim()) {
      next.name = "Full name is required";
    }
    if (!form.email.trim()) {
      next.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Enter a valid email address";
    }
    if (!form.password) {
      next.password = "Password is required";
    } else if (form.password.length < 6) {
      next.password = "Password must be at least 6 characters";
    }
    if (mode === "signup") {
      if (!form.confirmPassword) {
        next.confirmPassword = "Please confirm your password";
      } else if (form.password !== form.confirmPassword) {
        next.confirmPassword = "Passwords do not match";
      }
      if (!form.agreeTerms) {
        next.agreeTerms = "You must agree to the Terms of Service";
      }
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    validate();
    // UI only — no real auth
  };

  const switchMode = (m: Mode) => {
    setMode(m);
    setErrors({});
  };

  const inputBase =
    "w-full pl-11 pr-4 py-3 rounded-xl bg-white/5 border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-all text-sm";

  const inputCls = (field: keyof FieldErrors) =>
    cn(
      inputBase,
      errors[field]
        ? "border-destructive/60 ring-1 ring-destructive/40 bg-destructive/5"
        : "border-white/10 focus:ring-primary/40",
    );

  return (
    <div className="fixed inset-0 flex items-center justify-center overflow-auto">
      {/* Background gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-[oklch(0.18_0.04_283)] via-background to-[oklch(0.14_0.03_200)] pointer-events-none"
      />

      {/* Floating decorative shapes */}
      <FloatingShape className="top-[-5%] left-[-5%] w-80 h-80 bg-primary/20 blur-[80px]" />
      <FloatingShape className="bottom-[-5%] right-[-5%] w-96 h-96 bg-accent/15 blur-[100px]" />
      <FloatingShape className="top-1/3 right-[10%] w-48 h-48 bg-primary/10 blur-[60px]" />
      <FloatingShape className="bottom-1/3 left-[8%] w-56 h-56 bg-accent/10 blur-[70px]" />

      {/* Animated ring decorations */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{
          duration: 30,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        className="absolute top-[12%] right-[18%] w-24 h-24 rounded-full border border-primary/20 pointer-events-none"
      />
      <motion.div
        aria-hidden="true"
        animate={{ rotate: -360 }}
        transition={{
          duration: 40,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        className="absolute bottom-[15%] left-[15%] w-16 h-16 rounded-full border border-accent/20 pointer-events-none"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [-8, 8, -8] }}
        transition={{
          duration: 5,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
        className="absolute top-[20%] left-[20%] w-4 h-4 rounded-full bg-primary/40 pointer-events-none"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [8, -8, 8] }}
        transition={{
          duration: 7,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
        className="absolute bottom-[25%] right-[22%] w-3 h-3 rounded-full bg-accent/50 pointer-events-none"
      />

      {/* Auth card */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="relative w-full max-w-md mx-4 my-8 z-10"
      >
        {/* Logo link */}
        <Link
          to="/"
          className="flex items-center justify-center gap-2.5 mb-7 group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-200">
            <BookOpen className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-2xl gradient-text">
            EduPath
          </span>
        </Link>

        <GlassCard className="p-7 shadow-2xl">
          {/* Mode tabs */}
          <div
            className="flex bg-white/5 rounded-xl p-1 mb-7"
            data-ocid="auth-tabs"
            role="tablist"
            aria-label="Authentication mode"
          >
            {(["login", "signup"] as Mode[]).map((m) => (
              <button
                key={m}
                type="button"
                role="tab"
                aria-selected={mode === m}
                onClick={() => switchMode(m)}
                data-ocid={`auth-tab-${m}`}
                className={cn(
                  "flex-1 py-2.5 rounded-lg text-sm font-semibold capitalize transition-all duration-250",
                  mode === m
                    ? "bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-md"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {m === "login" ? "Sign In" : "Sign Up"}
              </button>
            ))}
          </div>

          {/* Social logins */}
          <div className="grid grid-cols-2 gap-3 mb-5">
            <button
              type="button"
              data-ocid="auth-google"
              className={cn(
                "flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-medium",
                "border border-white/10 bg-white/5 backdrop-blur-sm text-foreground",
                "hover:bg-white/10 hover:border-white/20 hover:shadow-lg hover:shadow-primary/10",
                "transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              )}
            >
              <svg
                className="w-4 h-4 shrink-0"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Google
            </button>
            <button
              type="button"
              data-ocid="auth-github"
              className={cn(
                "flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-medium",
                "border border-white/10 bg-white/5 backdrop-blur-sm text-foreground",
                "hover:bg-white/10 hover:border-white/20 hover:shadow-lg hover:shadow-primary/10",
                "transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              )}
            >
              <SiGithub className="w-4 h-4 shrink-0" aria-hidden="true" />
              GitHub
            </button>
          </div>

          {/* Divider */}
          <div className="relative flex items-center gap-3 mb-5">
            <div className="flex-1 border-t border-white/10" />
            <span className="text-xs text-muted-foreground px-1">or</span>
            <div className="flex-1 border-t border-white/10" />
          </div>

          {/* Form with fade transition */}
          <AnimatePresence mode="wait">
            <motion.form
              key={mode}
              initial={{ opacity: 0, x: mode === "login" ? -12 : 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: mode === "login" ? 12 : -12 }}
              transition={{ duration: 0.22, ease: "easeInOut" }}
              className="space-y-4"
              data-ocid="auth-form"
              onSubmit={handleSubmit}
              noValidate
            >
              {/* Full Name — signup only */}
              {mode === "signup" && (
                <div>
                  <label
                    htmlFor="auth-name"
                    className="block text-sm font-medium mb-1.5"
                  >
                    Full Name
                  </label>
                  <div className="relative">
                    <User
                      className={cn(
                        "absolute left-3.5 top-3.5 w-4 h-4",
                        errors.name
                          ? "text-destructive/70"
                          : "text-muted-foreground",
                      )}
                    />
                    <input
                      id="auth-name"
                      type="text"
                      value={form.name}
                      onChange={update("name")}
                      placeholder="Ahmed Khan"
                      className={inputCls("name")}
                      data-ocid="auth-name"
                      aria-invalid={!!errors.name}
                      aria-describedby={
                        errors.name ? "auth-name-err" : undefined
                      }
                    />
                  </div>
                  {errors.name && (
                    <p
                      id="auth-name-err"
                      className="mt-1.5 text-xs text-destructive"
                      role="alert"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>
              )}

              {/* Email */}
              <div>
                <label
                  htmlFor="auth-email"
                  className="block text-sm font-medium mb-1.5"
                >
                  Email Address
                </label>
                <div className="relative">
                  <Mail
                    className={cn(
                      "absolute left-3.5 top-3.5 w-4 h-4",
                      errors.email
                        ? "text-destructive/70"
                        : "text-muted-foreground",
                    )}
                  />
                  <input
                    id="auth-email"
                    type="email"
                    value={form.email}
                    onChange={update("email")}
                    placeholder="you@example.com"
                    className={inputCls("email")}
                    data-ocid="auth-email"
                    aria-invalid={!!errors.email}
                    aria-describedby={
                      errors.email ? "auth-email-err" : undefined
                    }
                  />
                </div>
                {errors.email && (
                  <p
                    id="auth-email-err"
                    className="mt-1.5 text-xs text-destructive"
                    role="alert"
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="auth-password"
                    className="block text-sm font-medium"
                  >
                    Password
                  </label>
                  {mode === "login" && (
                    <button
                      type="button"
                      data-ocid="auth-forgot"
                      className="text-xs text-primary hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring rounded"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock
                    className={cn(
                      "absolute left-3.5 top-3.5 w-4 h-4",
                      errors.password
                        ? "text-destructive/70"
                        : "text-muted-foreground",
                    )}
                  />
                  <input
                    id="auth-password"
                    type={showPw ? "text" : "password"}
                    value={form.password}
                    onChange={update("password")}
                    placeholder="••••••••"
                    className={cn(inputCls("password"), "pr-11")}
                    data-ocid="auth-password"
                    aria-invalid={!!errors.password}
                    aria-describedby={
                      errors.password ? "auth-password-err" : undefined
                    }
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw(!showPw)}
                    aria-label={showPw ? "Hide password" : "Show password"}
                    className="absolute right-3.5 top-3.5 text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none"
                  >
                    {showPw ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p
                    id="auth-password-err"
                    className="mt-1.5 text-xs text-destructive"
                    role="alert"
                  >
                    {errors.password}
                  </p>
                )}
              </div>

              {/* Confirm Password — signup only */}
              {mode === "signup" && (
                <div>
                  <label
                    htmlFor="auth-confirm-password"
                    className="block text-sm font-medium mb-1.5"
                  >
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock
                      className={cn(
                        "absolute left-3.5 top-3.5 w-4 h-4",
                        errors.confirmPassword
                          ? "text-destructive/70"
                          : "text-muted-foreground",
                      )}
                    />
                    <input
                      id="auth-confirm-password"
                      type={showConfirmPw ? "text" : "password"}
                      value={form.confirmPassword}
                      onChange={update("confirmPassword")}
                      placeholder="••••••••"
                      className={cn(inputCls("confirmPassword"), "pr-11")}
                      data-ocid="auth-confirm-password"
                      aria-invalid={!!errors.confirmPassword}
                      aria-describedby={
                        errors.confirmPassword
                          ? "auth-confirm-pw-err"
                          : undefined
                      }
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPw(!showConfirmPw)}
                      aria-label={
                        showConfirmPw
                          ? "Hide confirm password"
                          : "Show confirm password"
                      }
                      className="absolute right-3.5 top-3.5 text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none"
                    >
                      {showConfirmPw ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <p
                      id="auth-confirm-pw-err"
                      className="mt-1.5 text-xs text-destructive"
                      role="alert"
                    >
                      {errors.confirmPassword}
                    </p>
                  )}
                </div>
              )}

              {/* Remember Me — login only */}
              {mode === "login" && (
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={form.rememberMe}
                    onChange={update("rememberMe")}
                    className="w-4 h-4 rounded accent-primary cursor-pointer"
                    data-ocid="auth-remember"
                  />
                  <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                    Remember me
                  </span>
                </label>
              )}

              {/* Agree to Terms — signup only */}
              {mode === "signup" && (
                <div>
                  <label className="flex items-start gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={form.agreeTerms}
                      onChange={update("agreeTerms")}
                      className={cn(
                        "mt-0.5 w-4 h-4 rounded cursor-pointer accent-primary",
                        errors.agreeTerms &&
                          "outline outline-1 outline-destructive",
                      )}
                      data-ocid="auth-terms"
                    />
                    <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors leading-relaxed">
                      I agree to the{" "}
                      <span className="text-primary hover:underline cursor-pointer">
                        Terms of Service
                      </span>{" "}
                      and{" "}
                      <span className="text-primary hover:underline cursor-pointer">
                        Privacy Policy
                      </span>
                    </span>
                  </label>
                  {errors.agreeTerms && (
                    <p className="mt-1.5 text-xs text-destructive" role="alert">
                      {errors.agreeTerms}
                    </p>
                  )}
                </div>
              )}

              {/* Submit button */}
              <GradientButton
                type="submit"
                size="lg"
                className="w-full mt-2"
                data-ocid="auth-submit"
              >
                {mode === "login" ? "Sign In" : "Create Account"}
              </GradientButton>
            </motion.form>
          </AnimatePresence>
        </GlassCard>

        {/* Switch mode link */}
        <p className="text-center text-sm text-muted-foreground mt-5">
          {mode === "login"
            ? "Don't have an account?"
            : "Already have an account?"}{" "}
          <button
            type="button"
            onClick={() => switchMode(mode === "login" ? "signup" : "login")}
            className="text-primary hover:underline font-medium focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring rounded"
            data-ocid="auth-switch-mode"
          >
            {mode === "login" ? "Sign Up" : "Sign In"}
          </button>
        </p>
      </motion.div>
    </div>
  );
}
