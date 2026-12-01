import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, User } from "lucide-react";
import AuthShell from "../../components/pages/auth/AuthShell";
import { Field, FormError, PasswordField, SubmitButton } from "../../components/pages/auth/AuthFields";
import { Checkbox } from "../../components/ui/checkbox";
import { api } from "../../lib/api";
import { hydrateFromServer } from "../../lib/userStore";

export default function Register() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!agreeTerms) return setError("Please agree to the Terms and Privacy Policy to continue.");
    if (password.length < 6) return setError("Password must be at least 6 characters long.");

    setIsLoading(true);
    try {
      const data = await api.post("/auth/register", { name: fullName, email, password });
      if (!data?.token) throw new Error("Registration succeeded but no token was provided");
      localStorage.setItem("devsphere_token", data.token);
      await hydrateFromServer();
      setIsLoading(false);
      setIsSuccess(true);
      setTimeout(() => navigate("/dashboard"), 600);
    } catch (err) {
      setIsLoading(false);
      setError(err?.data?.error || err?.message || "Registration failed. Please try again.");
    }
  }

  return (
    <AuthShell
      title="Create your account"
      subtitle="It's free. Start with a roadmap or a coding problem."
      footer={<>Already have an account? <Link to="/login" className="font-bold text-primary hover:underline">Sign in</Link></>}
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <Field id="name" label="Full name" icon={User} required autoComplete="name" placeholder="Your name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
        <Field id="email" label="Email" icon={Mail} type="email" required autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        <PasswordField required autoComplete="new-password" placeholder="At least 6 characters" value={password} onChange={(e) => setPassword(e.target.value)} />
        <label className="flex cursor-pointer select-none items-center gap-2.5 text-sm text-on-surface-variant">
          <Checkbox checked={agreeTerms} onCheckedChange={setAgreeTerms} aria-label="Agree to the Terms and Privacy Policy" />
          I agree to the Terms and Privacy Policy
        </label>
        <FormError message={error} />
        <SubmitButton loading={isLoading} success={isSuccess}>Create account</SubmitButton>
      </form>
    </AuthShell>
  );
}
