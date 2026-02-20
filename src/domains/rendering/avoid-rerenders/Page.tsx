import { useState, useMemo, useCallback, memo } from "react";
import { useRenderCount } from "../../../shared/lib/useRenderCount";

// PROBLEM COMPONENT (Unnecessary render of a "heavy" block)
// Antipattern: Giant component or an expensive list that receives an "unstable object".
// If it receives a function or an object created in the parent "render", React.memo() won't
// help much to prevent repaints.
const HeavyList = ({
  items,
  onAction,
}: {
  items: string[];
  onAction: () => void;
}) => {
  const renders = useRenderCount();

  // Simulating a heavy render.
  // IMPORTANT: never use unnecessary loops in a production component.
  // const start = performance.now();
  // while (performance.now() - start < 10) {}

  return (
    <div
      style={{
        marginTop: "1rem",
        padding: "1rem",
        border: "1px solid var(--border-color)",
        borderRadius: "4px",
        backgroundColor: "var(--card-bg)",
      }}
    >
      <h5>
        Heavy List (Renders: <strong>{renders}</strong>)
      </h5>
      <p style={{ fontSize: "0.875rem" }}>
        This list processes {items.length} items.
      </p>
      <button
        onClick={onAction}
        style={{
          padding: "0.5rem",
          background: "#dc2626",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Execute Action on List (Unoptimized)
      </button>
    </div>
  );
};

// SOLUTION COMPONENT: Separation of Local vs Global or "Derived" State
// And proper memoization.

// If we wrap the component in React.memo, React will "remember" its last render and
// ONLY re-render if its "props" change based on referential comparison (Shallow compare).
const HeavyListOptimized = memo(
  ({ items, onAction }: { items: string[]; onAction: () => void }) => {
    const renders = useRenderCount();

    return (
      <div
        style={{
          marginTop: "1rem",
          padding: "1rem",
          border: "1px solid var(--primary-color)",
          borderRadius: "4px",
          backgroundColor: "var(--card-bg)",
        }}
      >
        <h5>
          Heavy List Optimistic (Renders: <strong>{renders}</strong>)
        </h5>
        <p style={{ fontSize: "0.875rem" }}>
          This list processes {items.length} items.
        </p>
        <button
          onClick={onAction}
          style={{
            padding: "0.5rem",
            background: "#059669",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Execute Action on List (Optimized)
        </button>
      </div>
    );
  },
);

export default function AvoidRerendersPage() {
  const [typedText, setTypedText] = useState("");
  const [globalCounter, setGlobalCounter] = useState(0);

  // Entire page counter
  const renders = useRenderCount();

  // === ANTIPATTERN ===
  // 1. Every time we type a character (typedText changes), the root component renders.
  // 2. When the parent renders, these local variables are RECREATED in memory.
  //    They have a new reference ("address") on each render.
  const rawItems = ["item 1", "item 2", "item 3"];
  const rawAction = () => {
    console.log("Unoptimized action");
  };

  // === SOLUTION (Proper Memoization) ===
  // useMemo will keep the same array reference unless its dependencies change.
  const memoizedItems = useMemo(() => ["item 1", "item 2", "item 3"], []);
  // useCallback will keep the function reference.
  const memoizedAction = useCallback(() => {
    console.log("Optimized action", globalCounter);
  }, [globalCounter]);

  return (
    <div>
      <h1>B1.1.3 — How to avoid unnecessary renders</h1>
      <p>
        Understanding unstable props and how `React.memo` breaks its promise
        without them.
      </p>

      <div
        style={{
          background: "var(--card-bg)",
          padding: "1.5rem",
          borderRadius: "8px",
          boxShadow: "none",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "1.5rem",
          }}
        >
          <h3>Quick Input Control</h3>
          <span>
            Root page renders: <strong>{renders}</strong>
          </span>
        </div>

        <div style={{ display: "flex", gap: "1rem", marginBottom: "2rem" }}>
          <div>
            <label
              style={{
                display: "block",
                fontSize: "0.875rem",
                fontWeight: 500,
                marginBottom: "0.25rem",
              }}
            >
              Type quickly here (Fast Local State)
            </label>
            <input
              type="text"
              value={typedText}
              onChange={(e) => setTypedText(e.target.value)}
              placeholder="Triggers re-renders..."
              style={{
                width: "250px",
                padding: "0.5rem",
                border: "1px solid #d1d5db",
                borderRadius: "4px",
              }}
            />
          </div>

          <div>
            <label
              style={{
                display: "block",
                fontSize: "0.875rem",
                fontWeight: 500,
                marginBottom: "0.25rem",
              }}
            >
              Change Global counter
            </label>
            <button
              onClick={() => setGlobalCounter((prev) => prev + 1)}
              style={{
                padding: "0.5rem",
                background: "#3b82f6",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Increment Global ({globalCounter})
            </button>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "2rem",
          }}
        >
          <div>
            <h4>Scenario: Antipattern</h4>
            <p style={{ fontSize: "0.875rem", color: "#94a3b8" }}>
              "rawItems" and "rawAction" are sent. Being an array and a function
              created on each render of the main page (by typing), the child's
              prop diffing detects a "change" and repaints this expensive list.
            </p>
            <HeavyList items={rawItems} onAction={rawAction} />
          </div>

          <div>
            <h4>Scenario: Solution</h4>
            <p style={{ fontSize: "0.875rem", color: "#94a3b8" }}>
              <code>React.memo</code> is used in the child, combined with{" "}
              <code>useMemo</code> and <code>useCallback</code> on the props we
              send to it. Typing will not modify these references, preventing
              the repaint.
            </p>
            <HeavyListOptimized
              items={memoizedItems}
              onAction={memoizedAction}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
