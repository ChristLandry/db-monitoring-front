"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { clearTokens, getAccessToken } from "../lib/auth";
import { useEffect, useState } from "react";

export function Navbar() {
  const router = useRouter();
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    setAuthenticated(Boolean(getAccessToken()));
  }, []);

  const handleLogout = () => {
    clearTokens();
    router.push("/login");
  };

  return (
    <div className="navbar">
      <Link href="/">Accueil</Link>
      <Link href="/dashboard">Dashboard</Link>
      <Link href="/users">Utilisateurs</Link>
      <Link href="/connections">Connexions</Link>
      <Link href="/monitorings">Monitorings</Link>
      {authenticated ? (
        <button type="button" className="secondary" onClick={handleLogout}>
          Déconnexion
        </button>
      ) : (
        <Link href="/login">Connexion</Link>
      )}
    </div>
  );
}
