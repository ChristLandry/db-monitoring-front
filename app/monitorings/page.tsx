"use client";

import { useEffect, useState } from "react";
import { MonitoringResponseDto } from "../../lib/types";
import { getMonitorings } from "../../lib/api";
import { Navbar } from "../../components/Navbar";

export default function MonitoringsPage() {
  const [monitorings, setMonitorings] = useState<MonitoringResponseDto[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMonitorings = async () => {
      setError(null);
      try {
        const response = await getMonitorings();
        setMonitorings(response);
      } catch (err) {
        setError((err as Error).message || "Impossible de charger les monitorings.");
      } finally {
        setLoading(false);
      }
    };

    loadMonitorings();
  }, []);

  return (
    <main>
      <Navbar />
      <section className="header">
        <h1>Monitorings</h1>
        <p>Liste des monitorings et leur statut.</p>
      </section>

      <div className="card">
        {error ? <p className="error">{error}</p> : null}
        {loading ? (
          <p>Chargement...</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Label</th>
                <th>Statut</th>
                <th>Canal</th>
                <th>Priorité</th>
              </tr>
            </thead>
            <tbody>
              {monitorings.map((monitoring) => (
                <tr key={monitoring.id}>
                  <td>{monitoring.label}</td>
                  <td>{monitoring.statut}</td>
                  <td>{monitoring.canalNotification}</td>
                  <td>{monitoring.priorite}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </main>
  );
}
