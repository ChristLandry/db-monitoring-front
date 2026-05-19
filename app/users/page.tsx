"use client";

import { useEffect, useState } from "react";
import { UserResponseDto } from "../../lib/types";
import { getUsers, deleteUser } from "../../lib/api";
import { Navbar } from "../../components/Navbar";

export default function UsersPage() {
  const [users, setUsers] = useState<UserResponseDto[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const loadUsers = async () => {
    setError(null);
    try {
      const response = await getUsers();
      setUsers(response);
    } catch (err) {
      setError((err as Error).message || "Impossible de charger les utilisateurs.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Supprimer cet utilisateur ?")) {
      return;
    }
    try {
      await deleteUser(id);
      setUsers((current) => current.filter((user) => user.id !== id));
    } catch (err) {
      setError((err as Error).message || "Impossible de supprimer l'utilisateur.");
    }
  };

  return (
    <main>
      <Navbar />
      <section className="header">
        <h1>Utilisateurs</h1>
        <p>Liste des utilisateurs et gestion simple.</p>
      </section>

      <div className="card">
        {error ? <p className="error">{error}</p> : null}
        {loading ? (
          <p>Chargement...</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Email</th>
                <th>Nom</th>
                <th>Rôle</th>
                <th>Actif</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.email}</td>
                  <td>{user.fullName}</td>
                  <td>{user.role}</td>
                  <td>{user.active ? "Oui" : "Non"}</td>
                  <td>
                    <button type="button" className="secondary" onClick={() => handleDelete(user.id)}>
                      Supprimer
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </main>
  );
}
