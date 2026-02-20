export default function DomainStructurePage() {
  return (
    <div>
      <h1>B1.3.1 — Domain Structure (Feature-Sliced Design)</h1>
      <p>
        Understanding why separating by "file type" does not scale against
        separating by "Business Responsibility".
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
          {/* ANTIPATTERN */}
          <div
            style={{
              padding: "1.5rem",
              backgroundColor: "var(--card-bg)",
              border: "1px solid #fecaca",
              borderRadius: "6px",
            }}
          >
            <h3 style={{ marginTop: 0, color: "#b91c1c" }}>
              🚫 Horizontal Structure (By Type)
            </h3>
            <p style={{ fontSize: "0.875rem", color: "var(--primary-color)" }}>
              Forces you to open 7 different folders to understand how the
              "Payments" or "Users" feature works. Very high Context Switching.
            </p>
            <pre
              style={{
                backgroundColor: "#292524",
                color: "#f5f5f4",
                padding: "1rem",
                borderRadius: "4px",
                fontSize: "0.75rem",
                overflowX: "auto",
              }}
            >
              {`my-app/
├── components/
│   ├── Button.tsx
│   ├── TaskList.tsx
│   └── UserProfile.tsx
├── hooks/
│   ├── useAuth.ts
│   └── useTasks.ts
├── api/
│   ├── authApi.ts
│   └── tasksApi.ts
└── store/
    ├── userSlice.ts
    └── taskSlice.ts`}
            </pre>
          </div>

          {/* SOLUTION */}
          <div
            style={{
              padding: "1.5rem",
              backgroundColor: "var(--card-bg)",
              border: "1px solid #a7f3d0",
              borderRadius: "6px",
            }}
          >
            <h3 style={{ marginTop: 0, color: "#047857" }}>
              ✅ Vertical Structure (By Domain)
            </h3>
            <p style={{ fontSize: "0.875rem", color: "var(--primary-color)" }}>
              Extreme co-location. Everything that changes together, lives
              together. Allows extracting a complete Feature to a future
              microservice if necessary.
            </p>
            <pre
              style={{
                backgroundColor: "#292524",
                color: "#f5f5f4",
                padding: "1rem",
                borderRadius: "4px",
                fontSize: "0.75rem",
                overflowX: "auto",
              }}
            >
              {`my-app/
├── shared/         # ⬅️ Global/Generic
│   ├── ui/         # Design System (Button)
│   └── api/        # Axios base interceptor
│
├── domains/        # ⬅️ Functional pieces
│   ├── auth/
│   │   ├── api/          # authEndpoints.ts
│   │   ├── model/        # authSlice.ts
│   │   ├── ui/           # LoginForm.tsx
│   │   └── index.ts      # Public API export
│   └── tasks/
│       ├── api/          # tasksEndpoints.ts
│       ├── model/        # tasksSlice.ts
│       └── ui/           # TaskList.tsx`}
            </pre>
          </div>
        </div>

        <div
          style={{
            marginTop: "2.5rem",
            padding: "1.5rem",
            backgroundColor: "#f8fafc",
            borderRadius: "8px",
            border: "1px solid #e2e8f0",
          }}
        >
          <h4 style={{ color: "#334155", marginTop: 0 }}>
            📌 Architectural Boundaries
          </h4>
          <ul
            style={{
              margin: 0,
              paddingLeft: "1.5rem",
              fontSize: "0.875rem",
              color: "#475569",
              lineHeight: 1.5,
            }}
          >
            <li>
              <strong>Strong Encapsulation:</strong> The module{" "}
              <code>tasks/</code> must never directly import anything from{" "}
              <code>auth/ui/LoginForm.tsx</code>.
            </li>
            <li>
              <strong>Index files (Barrels):</strong> We use{" "}
              <code>index.ts</code> at the root of each domain to export ONLY
              what we want to make "public" to the other domains (e.g.{" "}
              <code>TasksList</code>, <code>useTasks</code>). Keeps internal DTO
              models private.
            </li>
            <li>
              <strong>Fearless Refactoring:</strong> Changing how you store a
              Session token only touches the `auth/` folder. Zero fear of
              breaking "payments/".
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
