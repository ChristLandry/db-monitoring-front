"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { login } from "../../lib/api";
import { setTokens } from "../../lib/auth";
import { Navbar } from "../../components/Navbar";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const tokens = await login({ email, password });
      setTokens(tokens.accessToken, tokens.refreshToken);
      router.push("/dashboard");
    } catch (err) {
      setError((err as Error).message || "Erreur lors de la connexion");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <Navbar />
      <section className="header">
        <h1>Connexion</h1>
        <p>Entrez vos identifiants pour accéder à l’application.</p>
      </section>

      <div className="card" style={{ maxWidth: 560 }}>
        <form onSubmit={handleSubmit} className="grid">
          <label>
            Email
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
          </label>
          <label>
            Mot de passe
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>
          <div className="button-row">
            <button type="submit" disabled={loading}>
              {loading ? "Connexion..." : "Se connecter"}
            </button>
          </div>
          {error ? <div className="error">{error}</div> : null}
        </form>
      </div>
    </main>
  );
}
