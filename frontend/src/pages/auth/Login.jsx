import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail } from "lucide-react";
import AuthShell from "../../components/pages/auth/AuthShell";
import { Field, FormError, PasswordField, SubmitButton } from "../../components/pages/auth/AuthFields";
import { api } from "../../lib/api";
import { hydrateFromServer } from "../../lib/userStore";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      const data = await api.post("/auth/login", { email, password });
      if (!data?.token) throw new Error("Login failed, no token received");
      localStorage.setItem("devsphere_token", data.token);
      await hydrateFromServer();
      setIsLoading(false);
      setIsSuccess(true);
      setTimeout(() => navigate("/dashboard"), 600);
    } catch (err) {
      setIsLoading(false);
      setError(err?.data?.error || err?.message || "Invalid email or password");
    }
  }

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to continue learning."
      footer={<>New to Devsphere? <Link to="/register" className="font-bold text-primary hover:underline">Create an account</Link></>}
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <Field id="email" label="Email" icon={Mail} type="email" required autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        <PasswordField required autoComplete="current-password" placeholder="Your password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <FormError message={error} />
        <SubmitButton loading={isLoading} success={isSuccess}>Sign in</SubmitButton>
      </form>
    </AuthShell>
  );
}
