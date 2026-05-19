"use client";

import { useEffect, useState } from "react";
import { ConnectionResponseDto } from "../../lib/types";
import { getConnections } from "../../lib/api";
import { Navbar } from "../../components/Navbar";

export default function ConnectionsPage() {
  const [connections, setConnections] = useState<ConnectionResponseDto[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadConnections = async () => {
      setError(null);
      try {
        const response = await getConnections();
        setConnections(response);
      } catch (err) {
        setError((err as Error).message || "Impossible de charger les connexions.");
      } finally {
        setLoading(false);
      }
    };

    loadConnections();
  }, []);

  return (
    <main>
      <Navbar />
      <section className="header">
        <h1>Connexions DB</h1>
        <p>Liste des connexions vers les bases de données.</p>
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
                <th>Type</th>
                <th>Host</th>
                <th>Database</th>
              </tr>
            </thead>
            <tbody>
              {connections.map((connection) => (
                <tr key={connection.id}>
                  <td>{connection.label}</td>
                  <td>{connection.type}</td>
                  <td>{connection.host}</td>
                  <td>{connection.database}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </main>
  );
}
