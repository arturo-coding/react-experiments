import { useState, useEffect, useCallback, useRef } from "react";

// ====== GENERAL EFFECTS RULE ======
// - If it is the core business logic -> it must be an EventHandler (click, submit, etc).
// - If it is a synchronization with something outside React (pure DOM, LocalStorage, Initial Fetch) -> it is a Side Effect.
//
// COMMON ANTIPATTERN: Triggering analytics or complex mutations using useEffect
// just because "a state changed", removing control from the handler and scattering side-effects.

const AnalyticsButtonAntipattern = () => {
  const [clicked, setClicked] = useState(false);

  // ⚠️ ANTIPATTERN: The "track" event happens because "clicked" changed to true.
  // But what if we change clicked for another reason?
  // Or worse, what if StrictMode in Dev runs this effect 2 times mounting/unmounting?
  // Magic events are duplicated (Side effects implicitly coupled to state).
  useEffect(() => {
    if (clicked) {
      console.log("--- TRACK: Click Event (Dirty/magic effect) ---");
      // Reset after 2 sec to click it again (horrible loop to achieve this).
      setTimeout(() => setClicked(false), 2000);
    }
  }, [clicked]);

  return (
    <div
      style={{
        padding: "1.5rem",
        border: "1px solid var(--border-color)",
        borderRadius: "8px",
        backgroundColor: "var(--card-bg)",
      }}
    >
      <button
        onClick={() => setClicked(true)}
        disabled={clicked}
        style={{
          padding: "0.75rem 1rem",
          background: "#dc2626",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: clicked ? "not-allowed" : "pointer",
        }}
      >
        {clicked ? "Tracking... (Check console)" : "Click Effect (Antipattern)"}
      </button>
      <p
        style={{
          marginTop: "0.5rem",
          marginBottom: 0,
          fontSize: "0.8rem",
          color: "#b91c1c",
        }}
      >
        Sending analytics is done as an <i>effect</i> during render, not in the{" "}
        <i>handler</i> that originated the action.
      </p>
    </div>
  );
};

const AnalyticsButtonSolution = () => {
  const [clicked, setClicked] = useState(false);

  // ✅ SOLUTION: Imperative side-effects must go straight into EventHandlers (or thunks).
  // User interaction triggers the external action explicitly and safely, without the risk
  // of multiplying due to React's commit phase.
  const handleUserClick = useCallback(() => {
    // 1. Controlled synchronous/asynchronous actions (Direct Side-effect)
    console.log("+++ TRACK: Click Event (Clean EventHandler) +++");

    // 2. Pure state modifications (UI state)
    setClicked(true);
    setTimeout(() => setClicked(false), 2000);
  }, []);

  return (
    <div
      style={{
        padding: "1.5rem",
        border: "1px solid var(--primary-color)",
        borderRadius: "8px",
        backgroundColor: "var(--card-bg)",
      }}
    >
      <button
        onClick={handleUserClick}
        disabled={clicked}
        style={{
          padding: "0.75rem 1rem",
          background: "#059669",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: clicked ? "not-allowed" : "pointer",
        }}
      >
        {clicked ? "Tracking... (Check console)" : "Click Handler (Solution)"}
      </button>
      <p
        style={{
          marginTop: "0.5rem",
          marginBottom: 0,
          fontSize: "0.8rem",
          color: "#047857",
        }}
      >
        Sending is done "imperatively" in the handler (onClick), being traceable
        and safe against re-renders.
      </p>
    </div>
  );
};

// ====== CASE 2: IDEMPOTENCE IN EFFECTS ======
// A classic UseCase: Sync UI with a localStorage Draft using a real Debounce.
export default function SideEffectsPage() {
  const [draftText, setDraftText] = useState("");
  const [status, setStatus] = useState("Idle");

  // We keep a ref to control "if it's the first load" and avoid overwriting localStorage with ''
  const isFirstMount = useRef(true);

  // The side-effect is purely for synchronization with a system that "escapes" React (localStorage).
  // Therefore, a useEffect is entirely justified here, because we react to "State Derivation",
  // but we protect it with debounce and early returns (idempotence).
  useEffect(() => {
    if (isFirstMount.current) {
      const saved = localStorage.getItem("draft_b1_1_6");
      if (saved) setDraftText(saved);
      isFirstMount.current = false;
      return;
    }

    setStatus("Typing...");

    // We simulate a debounce and real save to localStorage
    const timeout = setTimeout(() => {
      localStorage.setItem("draft_b1_1_6", draftText);
      setStatus("Saved!");
      console.log("-> Async Idempotent Save in Storage =", draftText);
      setTimeout(() => setStatus("Idle"), 1000);
    }, 600);

    // ✅ CLEANUP PATTERN: Every time I type, the previous effect is cleaned up,
    // deleting the timeout before it triggers a useless persistence.
    return () => clearTimeout(timeout);
  }, [draftText]);

  return (
    <div>
      <h1>B1.1.6 — Side Effects Control</h1>
      <p>
        When to use Handlers (Click/Submit) vs When to use Effect
        (Subtraction/Synchronization).
      </p>

      <div
        style={{
          background: "var(--card-bg)",
          padding: "1.5rem",
          borderRadius: "8px",
          boxShadow: "none",
        }}
      >
        <h3 style={{ marginTop: 0 }}>Where to Place the Logic</h3>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "2rem",
            marginBottom: "2.5rem",
          }}
        >
          <AnalyticsButtonAntipattern />
          <AnalyticsButtonSolution />
        </div>

        <hr
          style={{
            border: "none",
            borderTop: "1px solid #e5e7eb",
            margin: "2rem 0",
          }}
        />

        <h3>Validating a Justified Side-Effect (Auto-draft)</h3>
        <p
          style={{
            fontSize: "0.875rem",
            color: "#94a3b8",
            margin: "0 0 1rem 0",
          }}
        >
          Type and you will see that it doesn't save until you stop for 600ms.
          It syncs our state (React) with LocalStorage (Browser), cleaning its
          async trace with the "return" of the useEffect robustly.
        </p>

        <div
          style={{
            display: "flex",
            gap: "1.5rem",
            alignItems: "center",
            backgroundColor: "var(--bg-color)",
            padding: "1rem",
            borderRadius: "6px",
            border: "1px solid var(--border-color)",
          }}
        >
          <input
            value={draftText}
            onChange={(e) => setDraftText(e.target.value)}
            style={{
              padding: "0.75rem",
              border: "1px solid #d1d5db",
              borderRadius: "4px",
              flex: 1,
            }}
            placeholder="Start writing your essay..."
          />
          <span
            style={{
              fontWeight: 600,
              padding: "0.5rem 1rem",
              borderRadius: "4px",
              backgroundColor:
                status === "Idle"
                  ? "#f3f4f6"
                  : status === "Typing..."
                    ? "#fef08a"
                    : "#bbf7d0",
              color:
                status === "Idle"
                  ? "#6b7280"
                  : status === "Typing..."
                    ? "#854d0e"
                    : "#166534",
              transition: "background-color 0.3s ease",
            }}
          >
            {status}
          </span>
        </div>
      </div>
    </div>
  );
}
