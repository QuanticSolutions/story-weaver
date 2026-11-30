import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, useAnimationControls } from "framer-motion";
import { Eye, EyeOff, Mail, Lock, Loader2 } from "lucide-react";
import { AuthShell, authButtonCls, authInputCls, authLabelCls } from "@/components/awh/AuthShell";
import { useCRMAuth } from "@/context/CRMAuthContext";

export const Route = createFileRoute("/crm/login")({
  head: () => ({
    meta: [
      { title: "Sign In — AWH Internal CRM" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: CRMLoginPage,
});

function CRMLoginPage() {
  const navigate = useNavigate();
  const { login, crmUser } = useCRMAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const controls = useAnimationControls();

  useEffect(() => {
    if (crmUser) navigate({ to: "/crm/dashboard" });
  }, [crmUser, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const u = await login(email, password);
    setLoading(false);
    if (u) {
      await controls.start({ opacity: 0, y: -20, transition: { duration: 0.4 } });
      navigate({ to: "/crm/dashboard" });
    } else {
      setError("Invalid credentials");
      controls.start({ x: [0, -10, 10, -8, 8, -4, 4, 0], transition: { duration: 0.5 } });
    }
  };

  return (
    <AuthShell
      badge="Internal CRM"
      title="Staff sign in"
      subtitle="Access your CRM workspace: leads, live chats, projects and tasks."
      sideTitle="Every author, every chat, every chapter in one place."
      sideText="Leads from the website, live chats and client projects all land here in real time."
      covers={[4, 15, 17]}
    >
      <motion.div
        animate={controls}
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="crm-email" className={authLabelCls}>
              Email
            </label>
            <div className="relative mt-1.5">
              <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/40" />
              <input
                id="crm-email"
                type="email"
                required
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={authInputCls}
                placeholder="you@americanwritershub.com"
              />
            </div>
          </div>
          <div>
            <label htmlFor="crm-password" className={authLabelCls}>
              Password
            </label>
            <div className="relative mt-1.5">
              <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/40" />
              <input
                id="crm-password"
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
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </motion.div>
    </AuthShell>
  );
}
