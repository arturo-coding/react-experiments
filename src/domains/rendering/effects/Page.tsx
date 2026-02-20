import { useState, useEffect } from "react";

// ====== CASE 1: THE STALE CLOSURE & MISSING DEPENDENCIES ANTIPATTERN ======
// Common problem: Using a setInterval that depends on a state value,
// but not including it in the dependency array (or ignoring the linter with eslint-disable).
// This causes the interval to "remember" (closure) the state value from the initial render.
function StaleClosureEffect() {
  const [count, setCount] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    // ANTIPATTERN (Stale Closure): The interval captures the 'count' from the moment it was created.
    // Since the dependency array is empty (or lying), it never reads the new count.
    const interval = setInterval(() => {
      // THIS LOGICALLY FAILS: It takes the count (e.g. 0) + 1 forever.
      setCount(count + 1);
      console.log("Stale Interval Triggered: count is always", count);
    }, 1000);

    return () => clearInterval(interval);

    // Intentional antipattern for the demo: do not add `count` to the dependencies.
    // Linter would complain, but many ignore the warning.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRunning]);

  return (
    <div
      style={{
        padding: "1rem",
        border: "1px solid var(--border-color)",
        borderRadius: "8px",
        backgroundColor: "var(--card-bg)",
      }}
    >
      <h4>🚫 Stale Closure (Antipattern)</h4>
      <p style={{ margin: 0 }}>Bad dependency in useEffect.</p>
      <div
        style={{
          margin: "1rem 0",
          display: "flex",
          gap: "1rem",
          alignItems: "center",
        }}
      >
        <button
          onClick={() => setIsRunning(!isRunning)}
          style={{
            padding: "0.5rem",
            background: "#dc2626",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          {isRunning ? "Stop (But look at your console)" : "Start (Failed)"}
        </button>
        <strong
          style={{
            fontSize: "1.5rem",
            minWidth: "3rem",
            display: "inline-block",
          }}
        >
          {count}
        </strong>
      </div>
      <p style={{ fontSize: "0.8rem", color: "var(--primary-color)", margin: 0 }}>
        It doesn't go past "1" because the function in the closure never reloads
        and <code>count</code> is always 0 for it.
      </p>
    </div>
  );
}

// ====== CASE 2: THE CORRECT SOLUTION FOR STATE (UPDATER FUNCTION) ======
// If the effect only needs to update a state based on its previous value,
// we use the "updater" function from the setter, thus avoiding adding the whole state to dependencies
// (and avoiding recreating the effect).
function CorrectDependencyEffect() {
  const [count, setCount] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      // SOLUTION: setCount receives the 'prev' value asynchronously directly from React,
      // escaping the Stale Closure without needing 'count' in the dependencies.
      setCount((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
    // Honest and minimal dependency: it only depends on 'isRunning'.
  }, [isRunning]);

  return (
    <div
      style={{
        padding: "1rem",
        border: "1px solid var(--primary-color)",
        borderRadius: "8px",
        backgroundColor: "var(--card-bg)",
      }}
    >
      <h4>✅ Honest Dependencies (Updater Solution)</h4>
      <p style={{ margin: 0 }}>Clean and working solution for intervals.</p>
      <div
        style={{
          margin: "1rem 0",
          display: "flex",
          gap: "1rem",
          alignItems: "center",
        }}
      >
        <button
          onClick={() => setIsRunning(!isRunning)}
          style={{
            padding: "0.5rem",
            background: "#059669",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          {isRunning ? "Stop" : "Start Correct"}
        </button>
        <strong
          style={{
            fontSize: "1.5rem",
            minWidth: "3rem",
            display: "inline-block",
          }}
        >
          {count}
        </strong>
      </div>
      <p style={{ fontSize: "0.8rem", color: "var(--primary-color)", margin: 0 }}>
        It adds up correctly because we use React's{" "}
        <code>prev =&#62; prev + 1</code>, dodging heavy dependencies.
      </p>
    </div>
  );
}

// ====== CASE 3: CASCADING EFFECTS / SEPARATION OF CONCERNS ======
// Antipattern: A gigantic effect that does 4 things at once. When 1 dependency of Task A changes,
// it re-executes everything and messes up Task B.

export default function EffectsPage() {
  return (
    <div>
      <h1>B1.1.5 — useEffect: Correct Dependencies and Antipatterns</h1>
      <p>Understanding why the dependency array should not be tricked.</p>

      <div
        style={{
          background: "var(--card-bg)",
          padding: "1.5rem",
          borderRadius: "8px",
          boxShadow: "none",
        }}
      >
        <h3>Stale Closures and Loops</h3>
        <p
          style={{
            fontSize: "0.9rem",
            color: "#94a3b8",
            marginBottom: "1.5rem",
          }}
        >
          A closure (lexical scope) in JS captures variables at the time the
          function is declared. If you omit a variable in the{" "}
          <code>useEffect</code> dependency array, React will not "renew" the
          function and you will be operating with ghosts (stale values).
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "2rem",
          }}
        >
          <StaleClosureEffect />
          <CorrectDependencyEffect />
        </div>

        <div
          style={{
            marginTop: "2.5rem",
            padding: "1.5rem",
            backgroundColor: "var(--card-bg)",
            borderRadius: "8px",
            border: "1px solid var(--border-color)",
          }}
        >
          <h4 style={{ color: "#b45309", marginTop: 0 }}>
            📌 Golden Rules with useEffect
          </h4>
          <ul
            style={{
              margin: 0,
              paddingLeft: "1.5rem",
              fontSize: "0.875rem",
              color: "#92400e",
              lineHeight: 1.5,
            }}
          >
            <li>
              <b>
                Never use `eslint-disable-next-line
                react-hooks/exhaustive-deps`.
              </b>{" "}
              If it asks for a dependency you "don't want", it's a *symptom*
              that your logic is mixed with visual effects.
            </li>
            <li>
              In effects that mutate an existing state, prefer using{" "}
              <code>setState(prev =&#62; prev + new)</code>. It will eliminate
              the need to put the whole state into dependencies.
            </li>
            <li>
              If an effect fetches a user and also initializes Google Analytics,
              separate them into two effects! Each effect should have{" "}
              <b>only one responsibility</b>.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
