export default function MicroFrontendsPage() {
  return (
    <div>
      <h1>B1.3.5 — Micro-Frontends (MFE) Concepts</h1>
      <p>
        Splitting large enterprise applications into independent deployment
        units.
      </p>

      <div
        style={{
          backgroundColor: "var(--card-bg)",
          padding: "1.5rem",
          borderRadius: "8px",
          boxShadow: "none",
        }}
      >
        <h3>Why do we need Micro-Frontends?</h3>
        <p
          style={{
            fontSize: "0.875rem",
            color: "#94a3b8",
            marginBottom: "2rem",
          }}
        >
          When 10 teams (50 engineers) push code to the same Mono-repo React
          codebase, the build time exceeds 20 minutes, and a CSS bug in
          "Payments" blocks the release of a critical fix in "Auth". MFEs break
          the monolith.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "2rem",
          }}
        >
          <div
            style={{
              padding: "1.5rem",
              backgroundColor: "#f8fafc",
              border: "1px solid #e2e8f0",
              borderRadius: "6px",
            }}
          >
            <h4 style={{ color: "#0f172a", marginTop: 0 }}>
              Approach 1: View Composition (Route level)
            </h4>
            <p style={{ fontSize: "0.875rem", color: "#475569" }}>
              A parent "Shell" application lazily loads entire pages from remote
              URLs. If the user navigates to <code>/payments</code>, the Shell
              dynamically downloads a bundled React app hosted on{" "}
              <code>payments.cdn.com</code>.
            </p>
            <ul
              style={{
                margin: 0,
                paddingLeft: "1.5rem",
                fontSize: "0.8rem",
                color: "#64748b",
              }}
            >
              <li>
                <strong>Pros:</strong> Perfect isolation. Tech agnostic
                (Payments can be Vue, Auth can be React).
              </li>
              <li>
                <strong>Cons:</strong> Cannot share State locally. Expensive
                initial page loads if common libraries aren't deduped.
              </li>
            </ul>
          </div>

          <div
            style={{
              padding: "1.5rem",
              backgroundColor: "#f8fafc",
              border: "1px solid #e2e8f0",
              borderRadius: "6px",
            }}
          >
            <h4 style={{ color: "#0f172a", marginTop: 0 }}>
              Approach 2: Component Composition (Module Federation)
            </h4>
            <p style={{ fontSize: "0.875rem", color: "#475569" }}>
              Using Webpack 5 Module Federation or Vite Federation. We "export"
              a specific component (e.g. <code>CheckoutCart</code>) and "import"
              it remotely into our Shell at runtime.
            </p>
            <ul
              style={{
                margin: 0,
                paddingLeft: "1.5rem",
                fontSize: "0.8rem",
                color: "#64748b",
              }}
            >
              <li>
                <strong>Pros:</strong> Feels like a single SPA. React and
                React-DOM are shared in memory (no dual loads). Seamless UX.
              </li>
              <li>
                <strong>Cons:</strong> High structural complexity. Must manage
                strictly shared dependency versions. Harder to test locally.
              </li>
            </ul>
          </div>
        </div>

        <hr
          style={{
            border: "none",
            borderTop: "1px solid #e5e7eb",
            margin: "2rem 0",
          }}
        />

        <div
          style={{
            backgroundColor: "var(--card-bg)",
            padding: "1.5rem",
            borderRadius: "6px",
            border: "1px solid var(--border-color)",
          }}
        >
          <h4 style={{ color: "#b45309", marginTop: 0 }}>
            📌 Webpack Module Federation Example (Mental Model)
          </h4>
          <pre
            style={{
              backgroundColor: "#1e293b",
              color: "#f8fafc",
              padding: "1rem",
              borderRadius: "4px",
              fontSize: "0.8rem",
              overflowWrap: "break-word",
              whiteSpace: "pre-wrap",
            }}
          >
            {`// App-Shell (Host) config:
remotes: {
  billingApp: "billing@https://billing.corp.com/remoteEntry.js",
}

// Inside App-Shell code:
// Dynamically downloads the module from the network at runtime!
const RemoteBillingDashboard = React.lazy(() => import('billingApp/Dashboard'));

function Shell() {
  return (
    <Suspense fallback={<Spinner />}>
      <RemoteBillingDashboard />
    </Suspense>
  )
}`}
          </pre>
        </div>
      </div>
    </div>
  );
}
