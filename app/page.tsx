import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <section className="header">
        <h1>Monitoring Platform</h1>
        <p>Interface Next.js pour consommer les API de surveillance et de configuration.</p>
      </section>

      <div className="card grid" style={{ maxWidth: 680 }}>
        <h2>Commencer</h2>
        <p>Connectez-vous, puis explorez les pages de dashboard, utilisateurs, connexions et monitorings.</p>
        <div className="navbar">
          <Link href="/login">Se connecter</Link>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/users">Utilisateurs</Link>
          <Link href="/connections">Connexions</Link>
          <Link href="/monitorings">Monitorings</Link>
        </div>
      </div>
    </main>
  );
}
