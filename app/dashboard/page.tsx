"use client";

import { useEffect, useState } from "react";
import { DashboardResponseDto } from "../../lib/types";
import { getDashboard } from "../../lib/api";
import { Navbar } from "../../components/Navbar";

export default function DashboardPage() {
  const [data, setData] = useState<DashboardResponseDto | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setError(null);
      try {
        const response = await getDashboard();
        setData(response);
      } catch (err) {
        setError((err as Error).message || "Impossible de charger le dashboard.");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  return (
    <main>
      <Navbar />
      <section className="header">
        <h1>Dashboard</h1>
        <p>Synthèse des statistiques et monitorings.</p>
      </section>

      <div className="grid">
        <div className="card secondary-card">
          <h2>Statistiques</h2>
          {error ? (
            <p className="error">{error}</p>
          ) : loading ? (
            <p>Chargement...</p>
          ) : data ? (
            <ul>
              <li>Alertes actives : {data.stats.alertesActives}</li>
              <li>Monitorings en erreur : {data.stats.monitoringsEnErreur}</li>
              <li>Taux de disponibilité : {data.stats.tauxDisponibilite}%</li>
            </ul>
          ) : (
            <p>Aucune donnée disponible.</p>
          )}
        </div>

        <div className="card secondary-card">
          <h2>Monitorings récents</h2>
          {error ? (
            <p className="error">{error}</p>
          ) : loading ? (
            <p>Chargement...</p>
          ) : data?.monitorings.length ? (
            <table className="table">
              <thead>
                <tr>
                  <th>Label</th>
                  <th>Statut</th>
                </tr>
              </thead>
              <tbody>
                {data.monitorings.map((monitoring) => (
                  <tr key={monitoring.id}>
                    <td>{monitoring.label}</td>
                    <td>{monitoring.statut}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>Aucun monitoring disponible.</p>
          )}
        </div>
      </div>
    </main>
  );
}
