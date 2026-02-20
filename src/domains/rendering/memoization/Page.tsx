import React, { useState, useMemo } from "react";
import { useRenderCount } from "../../../shared/lib/useRenderCount";

// ====== CASE 1: INEFFICIENT MEMOIZATION (ANTIPATTERN) ======
// Applying React.memo on a single div component (or one that takes milliseconds to render)
// but whose props (children) or primitives change 90% of the time.
// Consequence: React.memo's "shallow compare" of props executes *always*,
// adds CPU cost, fails (because props changed) and finally does the render anyway.
// It's a double performance penalty for a useless optimization!
const FastButMemoizedLabel = React.memo(({ text }: { text: string }) => {
  const renders = useRenderCount();
  return (
    <div
      style={{
        padding: "0.5rem",
        backgroundColor: "var(--card-bg)",
        borderRadius: "4px",
        marginTop: "0.5rem",
      }}
    >
      <p style={{ margin: 0, fontSize: "0.875rem" }}>
        <strong>Memoized Label (but always changes)</strong>
        <br />
        Text: {text}
      </p>
      <span style={{ fontSize: "0.75rem", color: "#94a3b8" }}>
        Renders: {renders}
      </span>
    </div>
  );
});

// ====== CASE 2: UNNECESSARY EXPENSIVE USEMEMO (ANTIPATTERN) ======
// Computing a dumb primitive (like adding A + B) and putting it in a useMemo.
// The memory (closure), dependencies setup and hook execution array, cost more logical cycles
// than the simple pure JavaScript operation during render.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const BadUseMemoSum = ({ a, b }: { a: number; b: number }) => {
  // Antipattern:
  const sumResult = useMemo(() => a + b, [a, b]);

  // Ideal solution would be:
  // const sumResult = a + b;

  return <span>{sumResult}</span>;
};

// ====== CASE 3: THE CORRECT USE ======
// Expensive computing that synchronously filters 1,000 items,
// or an array of objects with deep comparisons.
// And a React.memo for a huge DOM node (stock market chart).

export default function MemoizationPage() {
  const [fastText, setFastText] = useState("");
  const [renderTrigger, setRenderTrigger] = useState(0);

  // Entire page counter
  const renders = useRenderCount();

  // We generate a "huge database" (fake) that shouldn't be recalculated just
  // because the user types in an unrelated text box.
  const veryBigArray = useMemo(() => {
    // Long fake array.
    return Array.from({ length: 15000 }, (_, i) => ({
      id: i,
      value: `Item ${i}`,
    }));
  }, []);

  // EXPENSIVE OPERATION
  // We use useMemo to "avoid" filtering the huge array if we're only
  // changing the "fastText" input (which we use for Case 1).
  const calculateExpensiveFilter = useMemo(() => {
    // Same advice: Avoid long main thread blocks in production if possible!
    // Use WebWorkers if it's *very* critical. Here useMemo saves us from unrelated repaints.
    return veryBigArray.filter((item) => item.id % 2 === 0).length;
    // (We would put [veryBigArray] as a dependency, but it's static).
  }, [veryBigArray]);

  return (
    <div>
      <h1>B1.1.4 — Memoization (When yes and when no)</h1>
      <p>Deciding the Trade-offs: Memory/Comparator Cost vs Rendering Cost.</p>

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
          <h3>Main Panel</h3>
          <span>
            Root page renders: <strong>{renders}</strong>
          </span>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "2rem",
          }}
        >
          {/* COLUMN 1: Dumb Memoization (Antipattern) */}
          <div
            style={{
              backgroundColor: "#fff1f2",
              padding: "1.5rem",
              borderRadius: "6px",
              border: "1px solid #fecdd3",
            }}
          >
            <h4 style={{ color: "#be123c", marginTop: 0 }}>
              🚫 Useless Memoization
            </h4>
            <p style={{ fontSize: "0.875rem", color: "#94a3b8" }}>
              The component hosted below costs 0.1ms to paint green, but
              React.memo assigns it a task to compare the prev/next string that
              takes longer. In the end, the props ALWAYS change (the{" "}
              <code>fastText</code>). <br />
              <br />
              <b>
                Never memoize "leaf" components whose repaint is cheap or that
                change frequently.
              </b>
            </p>
            <input
              value={fastText}
              onChange={(e) => setFastText(e.target.value)}
              placeholder="Type something quickly..."
              style={{
                width: "100%",
                padding: "0.5rem",
                border: "1px solid #d1d5db",
                borderRadius: "4px",
                marginBottom: "1rem",
              }}
            />
            {/* This memo evaluates prop "text" vs next "text". If it always changes (because we're typing), it doesn't optimize anything, just adds overhead */}
            <FastButMemoizedLabel text={fastText} />
          </div>

          {/* COLUMN 2: Key Memoization (Solution) */}
          <div
            style={{
              backgroundColor: "var(--card-bg)",
              padding: "1.5rem",
              borderRadius: "6px",
              border: "1px solid #a7f3d0",
            }}
          >
            <h4 style={{ color: "#047857", marginTop: 0 }}>
              ✅ The necessary useMemo
            </h4>
            <p style={{ fontSize: "0.875rem", color: "#94a3b8" }}>
              This block contains a calculation of{" "}
              {veryBigArray.length.toLocaleString()} items (filtering evens).
              Since we use <code>useMemo</code> without dependencies that change
              with our unrelated input, the heavy calculation{" "}
              <strong>is completely skipped</strong> when we type in Column 1.
            </p>

            <div
              style={{
                background: "var(--card-bg)",
                padding: "1rem",
                borderRadius: "4px",
                textAlign: "center",
                fontWeight: "bold",
              }}
            >
              Filtered Items: {calculateExpensiveFilter.toLocaleString()}
            </div>

            <p
              style={{
                fontSize: "0.875rem",
                color: "#94a3b8",
                marginTop: "1rem",
              }}
            >
              Do you want to force a global render without touching the heavy
              data?
            </p>
            <button
              onClick={() => setRenderTrigger((prev) => prev + 1)}
              style={{
                padding: "0.5rem",
                background: "#10b981",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                width: "100%",
              }}
            >
              Cause Useless Global Render ({renderTrigger})
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
