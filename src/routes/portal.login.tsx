import { createFileRoute, useNavigate, redirect } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, useAnimationControls } from "framer-motion";
import { Eye, EyeOff, Mail, Lock, Loader2 } from "lucide-react";
import { AuthShell, authButtonCls, authInputCls, authLabelCls } from "@/components/awh/AuthShell";
import { usePortalAuth } from "@/context/PortalAuthContext";

export const Route = createFileRoute("/portal/login")({
  head: () => ({
    meta: [
      { title: "Sign In — AWH Client Portal" },
      { name: "description", content: "Sign in to track your publishing journey." },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const { login, isLoggedIn } = usePortalAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const controls = useAnimationControls();

  useEffect(() => {
    if (isLoggedIn) navigate({ to: "/portal/dashboard" });
  }, [isLoggedIn, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const ok = await login(email.trim(), password);
    setLoading(false);
    if (ok) {
      await controls.start({ opacity: 0, y: -20, transition: { duration: 0.4 } });
      navigate({ to: "/portal/dashboard" });
    } else {
      setError("Invalid email or password");
      controls.start({ x: [0, -10, 10, -8, 8, -4, 4, 0], transition: { duration: 0.5 } });
    }
  };

  return (
    <AuthShell
      badge="Client portal"
      title="Welcome back"
      subtitle="Sign in to follow your book's progress, files, invoices and messages."
      sideTitle="Follow your book from first draft to launch day."
      sideText="See every stage, approve chapters and covers, download files and message your project manager."
      covers={[13, 10, 16]}
    >
      <motion.div
        animate={controls}
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="portal-email" className={authLabelCls}>
              Email
            </label>
            <div className="relative mt-1.5">
              <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/40" />
              <input
                id="portal-email"
                type="email"
                required
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={authInputCls}
                placeholder="you@email.com"
              />
            </div>
          </div>

          <div>
            <label htmlFor="portal-password" className={authLabelCls}>
              Password
            </label>
            <div className="relative mt-1.5">
              <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/40" />
              <input
                id="portal-password"
                type={showPwd ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`${authInputCls} pr-10`}
                placeholder="••••••••"
              />
              <button
                type="button"
                aria-label={showPwd ? "Hide password" : "Show password"}
                onClick={() => setShowPwd((v) => !v)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-navy/40 hover:text-navy"
              >
                {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-xl bg-brand-red/10 px-3.5 py-2.5 text-sm text-brand-red"
            >
              {error}
            </div>
          )}

          <button type="submit" disabled={loading} className={authButtonCls}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            {loading ? "Signing in…" : "Sign in"}
          </button>

          <p className="flex items-center justify-center gap-1.5 pt-1 text-xs text-navy/55">
            <Mail className="h-3.5 w-3.5" />
            Having trouble? Contact your project manager.
          </p>
        </form>
      </motion.div>
    </AuthShell>
  );
}

// Re-export for usage by guards if needed
export { Route as LoginRoute };

// Helper used by other portal routes via beforeLoad
export function requireAuthGuard(isLoggedIn: boolean) {
  if (!isLoggedIn) {
    throw redirect({ to: "/portal/login" });
  }
}
