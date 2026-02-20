import { useReducer } from "react";

// ==========================================
// ONE-WAY DATA FLOW SIMULATION
// ==========================================
// In order not to mount a whole Redux Store again, we will demonstrate the pure "Reducer Pattern",
// the core under which React Context/Redux and Zustand operate under the hood.

type FlowState = {
  logs: string[];
  counter: number;
};

// ACTIONS (Intentional user events, NOT direct mutations)
type Action =
  | { type: "UI/CLICK_INCREMENT" }
  | { type: "API/FETCH_SUCCESS"; payload: number }
  | { type: "SYSTEM/RESET" };

// REDUCER (Pure and auditable state change, Occurs ALWAYS and ONLY due to an ACTION)
const flowReducer = (state: FlowState, action: Action): FlowState => {
  switch (action.type) {
    case "UI/CLICK_INCREMENT":
      return {
        ...state,
        counter: state.counter + 1,
        logs: [
          ...state.logs,
          `[${new Date().toLocaleTimeString()}] UI Dispatch: Increment ${state.counter + 1}`,
        ],
      };
    case "API/FETCH_SUCCESS":
      return {
        ...state,
        counter: state.counter + action.payload,
        logs: [
          ...state.logs,
          `[${new Date().toLocaleTimeString()}] API Dispatch: Succesfully applied offset. Total: ${state.counter + action.payload}`,
        ],
      };
    case "SYSTEM/RESET":
      return {
        logs: [
          ...state.logs,
          `[${new Date().toLocaleTimeString()}] System: Hard Reset`,
        ],
        counter: 0,
      };
    default:
      return state;
  }
};

export default function DataFlowPage() {
  const [state, dispatch] = useReducer(flowReducer, { logs: [], counter: 0 });

  return (
    <div>
      <h1>B1.2.5 — One-Way Data Flow and Traceability</h1>
      <p>
        Understanding Flux Architecture: dispatch(Action) -&gt; Reducer(State)
        -&gt; UI(Render)
      </p>

      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "2rem" }}
      >
        {/* INTERACTION PANEL (UI) */}
        <div
          style={{
            backgroundColor: "var(--card-bg)",
            padding: "1.5rem",
            borderRadius: "8px",
            boxShadow: "none",
          }}
        >
          <h3 style={{ marginTop: 0 }}>User Panel</h3>
          <p style={{ fontSize: "0.875rem", color: "#94a3b8" }}>
            The UI never mutates state. It just shouts:{" "}
            <i>"Dispatch: This happened"</i>.
          </p>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
              marginTop: "1.5rem",
            }}
          >
            <button
              onClick={() => dispatch({ type: "UI/CLICK_INCREMENT" })}
              style={{
                padding: "0.5rem",
                background: "#3b82f6",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              1. Increment (UI Action)
            </button>
            <button
              onClick={() => {
                // Async simulation: would first throw pending, etc.
                setTimeout(
                  () => dispatch({ type: "API/FETCH_SUCCESS", payload: 10 }),
                  500,
                );
              }}
              style={{
                padding: "0.5rem",
                background: "#10b981",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              2. Simulate API Push (+10 in 500ms)
            </button>
            <br />
            <button
              onClick={() => dispatch({ type: "SYSTEM/RESET" })}
              style={{
                padding: "0.5rem",
                background: "#ef4444",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              System Reset
            </button>
          </div>
        </div>

        {/* DEBUGGING / STORE PANEL (Audit) */}
        <div
          style={{
            backgroundColor: "#1e293b",
            padding: "1.5rem",
            borderRadius: "8px",
            color: "#f8fafc",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <h3 style={{ marginTop: 0, color: "#38bdf8" }}>
            Audit / Time-travel (Log)
          </h3>

          <div
            style={{
              marginBottom: "1rem",
              padding: "1rem",
              backgroundColor: "#0f172a",
              borderRadius: "4px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span>Store Counter:</span>
            <strong style={{ fontSize: "1.5rem", color: "#34d399" }}>
              {state.counter}
            </strong>
          </div>

          <div
            style={{
              flex: 1,
              overflowY: "auto",
              backgroundColor: "#020617",
              padding: "1rem",
              borderRadius: "4px",
              fontSize: "0.8rem",
              fontFamily: "monospace",
            }}
          >
            {state.logs.length === 0 && (
              <span style={{ color: "#64748b" }}>
                Waiting for the first action...
              </span>
            )}
            {state.logs.map((log, i) => (
              <div
                key={i}
                style={{
                  marginBottom: "0.5rem",
                  borderBottom: "1px dashed #334155",
                  paddingBottom: "0.25rem",
                }}
              >
                {log}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        style={{
          marginTop: "2.5rem",
          padding: "1.5rem",
          backgroundColor: "#fdf2f8",
          borderRadius: "8px",
          border: "1px solid #fbcfe8",
        }}
      >
        <h4 style={{ color: "#9d174d", marginTop: 0 }}>
          📌 Modern React's "One-Way Binding"
        </h4>
        <p
          style={{
            margin: 0,
            fontSize: "0.875rem",
            color: "#be185d",
            lineHeight: 1.5,
          }}
        >
          Original AngularJS had chaotic "Two-way data binding" (Modify UI and
          Model changes magically). With Flux/Redux/React: The UI fires{" "}
          <strong>Actions</strong>, the <strong>Store/Reducer</strong> decides
          how to update itself in a central, isolated point, and the UI repaints
          itself reacting to that new immutable <strong>State</strong> as a
          Source-of-Truth. Nothing happens under the table.
        </p>
      </div>
    </div>
  );
}
