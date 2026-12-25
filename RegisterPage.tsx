import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault(); setError(""); setBusy(true);
    try { await register(name, email, password); navigate("/profile", { replace: true }); }
    catch (e) { setError(e instanceof Error ? e.message : "Registration failed."); }
    finally { setBusy(false); }
  }

  return <main className="page form-page">
    <h1>Create account</h1>
    <form onSubmit={submit}>
      <label>Full name<input value={name} onChange={e => setName(e.target.value)} required /></label>
      <label>Email<input type="email" value={email} onChange={e => setEmail(e.target.value)} required /></label>
      <label>Password<input type="password" minLength={8} value={password} onChange={e => setPassword(e.target.value)} required /></label>
      {error && <p className="error" role="alert">{error}</p>}
      <button disabled={busy}>{busy ? "Creating account..." : "Register"}</button>
    </form>
    <p>Already registered? <Link to="/login">Sign in</Link></p>
  </main>;
}
