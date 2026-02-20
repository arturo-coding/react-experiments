import { useState, useEffect } from "react";

// ==========================================
// ANTIPATTERN: Mixed Responsibilities (The God Component)
// ==========================================
// A component that fetches data, manages business logic, renders UI, handles API errors,
// and maps DTOs into Domain Models all at the same time.
const GodComponentAntipattern = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // 1. Has knowledge of URLs (Infrastructure leak)
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("API down");
        return res.json();
      })
      .then((data) => {
        // 2. Maps DTOs to view models (Business Logic leak)
        const formatted = data.map((u: any) => ({
          ...u,
          displayName: `${u.name.toUpperCase()} (${u.email})`,
        }));
        setUsers(formatted);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // 3. Renders HTML elements directly (UI logic)
  if (loading) return <div>Loading users...</div>;
  if (error) return <div style={{ color: "red" }}>Error: {error}</div>;

  return (
    <div
      style={{
        padding: "1.5rem",
        border: "1px solid var(--border-color)",
        backgroundColor: "var(--card-bg)",
        borderRadius: "8px",
      }}
    >
      <h3 style={{ marginTop: 0, color: "#b91c1c" }}>🚫 God Component</h3>
      <ul>
        {users.slice(0, 3).map((u) => (
          <li key={u.id}>{u.displayName}</li>
        ))}
      </ul>
    </div>
  );
};

// ==========================================
// SOLUTION: Separation of Concerns
// ==========================================

// 1. INFRASTRUCTURE & DOMAIN MODEL (Usually in api/ and model/ folders)
const fetchDomainUsers = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  if (!res.ok) throw new Error("API down");
  const data = await res.json();
  // Map DTO -> Domain inside the service layer
  return data.map((u: any) => ({
    id: u.id,
    displayName: `${u.name.toUpperCase()} (${u.email})`,
  }));
};

// 2. CUSTOM HOOK (Business Logic / Orchestration layer)
const useUsersLogic = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchDomainUsers()
      .then(setUsers)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return { users, loading, error };
};

// 3. PRESENTATIONAL COMPONENT (Pure UI layer, easy to test with Storybook)
const UsersListUI = ({
  users,
  loading,
  error,
}: {
  users: any[];
  loading: boolean;
  error: string | null;
}) => {
  if (loading) return <div>Loading cleanly...</div>;
  if (error) return <div style={{ color: "red" }}>Error: {error}</div>;

  return (
    <div
      style={{
        padding: "1.5rem",
        border: "1px solid var(--primary-color)",
        backgroundColor: "var(--card-bg)",
        borderRadius: "8px",
      }}
    >
      <h3 style={{ marginTop: 0, color: "#047857" }}>
        ✅ Separated Presentation
      </h3>
      <ul>
        {users.slice(0, 3).map((u) => (
          <li key={u.id}>{u.displayName}</li>
        ))}
      </ul>
    </div>
  );
};

// 4. CONTAINER COMPONENT (Wires Logic + UI)
const UsersContainer = () => {
  const { users, loading, error } = useUsersLogic();
  return <UsersListUI users={users} loading={loading} error={error} />;
};

export default function SeparationPage() {
  return (
    <div>
      <h1>B1.3.3 — Separation of Concerns (SoC)</h1>
      <p>
        Decoupling UI, Business Logic, and Infrastructure into distinct layers.
      </p>

      <div
        style={{
          backgroundColor: "var(--card-bg)",
          padding: "1.5rem",
          borderRadius: "8px",
          boxShadow: "none",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "2rem",
          }}
        >
          <div>
            <h3>The God Component</h3>
            <p
              style={{
                fontSize: "0.875rem",
                color: "#94a3b8",
                marginBottom: "1rem",
              }}
            >
              Hard to test without mocking 'fetch'. You cannot reuse the
              data-fetching logic in another view.
            </p>
            <GodComponentAntipattern />
          </div>

          <div>
            <h3>The Layered Approach</h3>
            <p
              style={{
                fontSize: "0.875rem",
                color: "#94a3b8",
                marginBottom: "1rem",
              }}
            >
              We extract logic into a Custom Hook, infrastructure into a
              Fetcher/Service, and UI into a Dummy component.
            </p>
            <UsersContainer />
          </div>
        </div>
      </div>
    </div>
  );
}
