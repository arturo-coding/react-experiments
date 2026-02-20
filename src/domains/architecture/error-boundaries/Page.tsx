import React from "react";

// ==========================================
// ERROR BOUNDARY (React Class Component)
// ==========================================
// Function components CANNOT be Error Boundaries yet (as of React 18).
// You must use a class component to catch rendering errors in child components.

class ErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(_error: any) {
    // Update state so the next render will show the fallback UI.
    return { hasError: true };
  }

  componentDidCatch(error: any, errorInfo: any) {
    // You can also log the error to an error reporting service like Sentry
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      // You can render any custom fallback UI
      return this.props.fallback;
    }

    return this.props.children;
  }
}

// BUGGY COMPONENT (Simulates a render crash)
const BuggyWidget = () => {
  // Let's pretend some data came back null unexpectedly
  const user: any = null;
  // This will intentionally throw a TypeError: Cannot read properties of null
  return <div>{user.profile.name}</div>;
};

export default function ErrorBoundariesPage() {
  const [showBug, setShowBug] = React.useState(false);

  return (
    <div>
      <h1>B1.3.7 — Error Boundaries & Resilience</h1>
      <p>
        Stopping a small failure in a widget from bringing down the entire
        Single Page Application.
      </p>

      <div
        style={{
          backgroundColor: "var(--card-bg)",
          padding: "1.5rem",
          borderRadius: "8px",
          boxShadow: "none",
        }}
      >
        <h3>UI Resilience</h3>
        <p
          style={{
            fontSize: "0.875rem",
            color: "#94a3b8",
            marginBottom: "2rem",
          }}
        >
          By default, if one component throws an error during rendering, React
          unmounts the whole component tree (Yellow Screen of Death/Blank
          Screen). We use Error Boundaries to contain the blast radius.
        </p>

        <div
          style={{
            padding: "1.5rem",
            border: "2px dashed #cbd5e1",
            borderRadius: "8px",
            backgroundColor: "#f8fafc",
            position: "relative",
          }}
        >
          <h4 style={{ margin: "0 0 1rem 0", color: "#334155" }}>
            Dashboard Section
          </h4>

          {/* We wrap the potentially dangerous widget in the Boundary */}
          <ErrorBoundary
            fallback={
              <div
                style={{
                  padding: "1rem",
                  backgroundColor: "#fee2e2",
                  border: "1px solid var(--border-color)",
                  borderRadius: "4px",
                  color: "#991b1b",
                }}
              >
                <strong>⚠️ Widget Failed to Load.</strong> The rest of the page
                still works fine!
                <button
                  onClick={() => window.location.reload()}
                  style={{
                    display: "block",
                    marginTop: "0.5rem",
                    padding: "0.25rem 0.5rem",
                  }}
                >
                  Retry
                </button>
              </div>
            }
          >
            {showBug ? (
              <BuggyWidget />
            ) : (
              <div
                style={{
                  padding: "1rem",
                  backgroundColor: "#dcfce7",
                  border: "1px solid #22c55e",
                  borderRadius: "4px",
                  color: "#166534",
                }}
              >
                Healthy Widget! (Click below to crash me)
              </div>
            )}
          </ErrorBoundary>

          <br />
          <button
            onClick={() => setShowBug(true)}
            style={{
              padding: "0.5rem 1rem",
              backgroundColor: "#ef4444",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Render Buggy Widget
          </button>
        </div>

        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            backgroundColor: "#eff6ff",
            borderRadius: "6px",
            border: "1px solid #bfdbfe",
          }}
        >
          <h4 style={{ color: "#1e40af", marginTop: 0 }}>📌 Best Practices</h4>
          <ul
            style={{
              margin: 0,
              paddingLeft: "1.5rem",
              fontSize: "0.875rem",
              color: "#1d4ed8",
              lineHeight: 1.5,
            }}
          >
            <li>
              <strong>Granularity:</strong> Don't just wrap the root
              `&lt;App&gt;`. Wrap individual complex widgets, sidebar, main
              content, etc.
            </li>
            <li>
              <strong>Asynchronous logic:</strong> Error Boundaries do{" "}
              <strong>NOT</strong> catch errors inside `setTimeout`, promises,
              or event handlers (`onClick`). You must use standard `try/catch`
              there. They only catch errors in the <i>render phase</i>,
              lifecycle methods, and constructors.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
