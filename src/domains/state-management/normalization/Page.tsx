import { useState } from "react";

// ==========================================
// ANTIPATTERN: Nested State (Deep Array of Objects)
// ==========================================
// Very common when taking the array directly from the API /backend and putting it into State.
// Disadvantages:
// 1. O(N) to find and update a deep task.
// 2. You need to clone the ENTIRE nested tree to avoid mutating the original object (Expensive Immutability).
const NestedAntipattern = () => {
  const [data, setData] = useState([
    {
      id: "p1",
      name: "Project Alpha",
      tasks: [
        { id: "t1", title: "Design DB", completed: false },
        { id: "t2", title: "Configure CI", completed: true },
      ],
    },
    {
      id: "p2",
      name: "Project Beta",
      tasks: [{ id: "t3", title: "UI Mockups", completed: false }],
    },
  ]);

  // Completing t1 is a propagation nightmare
  const completeT1 = () => {
    // To update T1, you must map O(N) to projects, find p1,
    // spread the project, then iterate O(N) over tasks, spread the task.
    setData((prev) =>
      prev.map((p) =>
        p.id === "p1"
          ? {
              ...p,
              tasks: p.tasks.map((t) =>
                t.id === "t1" ? { ...t, completed: !t.completed } : t,
              ),
            }
          : p,
      ),
    );
  };

  return (
    <div
      style={{
        backgroundColor: "var(--card-bg)",
        padding: "1.5rem",
        borderRadius: "8px",
        boxShadow: "none",
      }}
    >
      <h3 style={{ marginTop: 0, color: "#ef4444" }}>Nested State (Horror)</h3>
      <p style={{ fontSize: "0.875rem", color: "#94a3b8" }}>
        Mapping Arrays looking for deep nesting. Noisy and expensive code.
      </p>
      <button
        onClick={completeT1}
        style={{
          padding: "0.5rem",
          background: "#3b82f6",
          color: "white",
          border: "none",
          borderRadius: "4px",
        }}
      >
        Toggle 't1' (Design DB) status
      </button>
      <pre
        style={{
          backgroundColor: "var(--card-bg)",
          padding: "1rem",
          borderRadius: "4px",
          fontSize: "0.75rem",
          overflow: "auto",
          maxHeight: "200px",
        }}
      >
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
};

// ==========================================
// SOLUTION: Normalized State (Relational DB on client)
// ==========================================
// Redux Toolkit provides `createEntityAdapter`, but for this example I'll do it manually to
// showcase O(1) Access pattern and entity separation.
const NormalizedSolution = () => {
  // Entities are saved by their ID as a dictionary (Object or Map).
  const [projectsById] = useState<Record<string, any>>({
    p1: { id: "p1", name: "Project Alpha", taskIds: ["t1", "t2"] },
    p2: { id: "p2", name: "Project Beta", taskIds: ["t3"] },
  });

  const [tasksById, setTasksById] = useState<Record<string, any>>({
    t1: { id: "t1", title: "Design DB", completed: false },
    t2: { id: "t2", title: "Configure CI", completed: true },
    t3: { id: "t3", title: "UI Mockups", completed: false },
  });

  // Completing t1 is an O(1) Key Lookup marvel
  const completeT1 = () => {
    setTasksById((prev) => ({
      ...prev,
      ["t1"]: {
        ...prev["t1"],
        completed: !prev["t1"].completed,
      },
    }));
  };

  return (
    <div
      style={{
        backgroundColor: "var(--card-bg)",
        padding: "1.5rem",
        borderRadius: "8px",
        boxShadow: "none",
      }}
    >
      <h3 style={{ marginTop: 0, color: "#10b981" }}>
        Normalized State (O(1))
      </h3>
      <p style={{ fontSize: "0.875rem", color: "#94a3b8" }}>
        Fast Dictionary key lookups. References by IDs. Direct update without
        sweeping everything.
      </p>
      <button
        onClick={completeT1}
        style={{
          padding: "0.5rem",
          background: "#3b82f6",
          color: "white",
          border: "none",
          borderRadius: "4px",
        }}
      >
        Toggle 't1' (Design DB) status
      </button>
      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}
      >
        <pre
          style={{
            backgroundColor: "var(--card-bg)",
            padding: "1rem",
            borderRadius: "4px",
            fontSize: "0.75rem",
            overflow: "auto",
            maxHeight: "200px",
          }}
        >
          {JSON.stringify(projectsById, null, 2)}
        </pre>
        <pre
          style={{
            backgroundColor: "var(--card-bg)",
            padding: "1rem",
            borderRadius: "4px",
            fontSize: "0.75rem",
            overflow: "auto",
            maxHeight: "200px",
          }}
        >
          {JSON.stringify(tasksById, null, 2)}
        </pre>
      </div>
    </div>
  );
};

// ==========================================
// MAIN PAGE B1.2.2
// ==========================================
export default function NormalizationPage() {
  return (
    <div>
      <h1>B1.2.2 — State Normalization</h1>
      <p>
        Avoiding nested mutant objects that choke the immutability tree of React
        and Redux.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "2rem" }}>
        <NestedAntipattern />
        <NormalizedSolution />
      </div>
    </div>
  );
}
