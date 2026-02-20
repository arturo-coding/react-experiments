export default function ScalabilityPage() {
  return (
    <div>
      <h1>B1.2.6 — Scalability and Enterprise Redux Conventions</h1>
      <p>
        How to organize applications of 500k lines of code and 40 developers.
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
          <div
            style={{ borderRight: "1px solid #e5e7eb", paddingRight: "1.5rem" }}
          >
            <h3 style={{ marginTop: 0, color: "#2563eb" }}>
              1. Ducks Pattern / Feature Slices
            </h3>
            <p style={{ fontSize: "0.875rem", color: "#94a3b8" }}>
              Instead of `/actions`, `/reducers` and `/types` folders separated
              by a thousand ocean miles, we group everything related to a domain
              (Auth, Tasks) in a{" "}
              <strong style={{ color: "purple" }}>.slice.ts</strong>
              or in its own folder with its ownership. If the "Tasks" feature is
              deleted, the folder is deleted and UI, Store, Models, and Tests
              disappear in a single blow.
            </p>
          </div>

          <div>
            <h3 style={{ marginTop: 0, color: "#10b981" }}>
              2. Code-Splitting Reducers (Asynchronous)
            </h3>
            <p style={{ fontSize: "0.875rem", color: "#94a3b8" }}>
              In React, being an SPA, loading an application with 40 Redux
              domains on the <i>first-paint</i> would kill the Web Vitals.{" "}
              <br />
              <br />
              <b>Solution: </b> The <code>store.replaceReducer()</code> API (or
              libraries like <i>redux-dynamic-modules</i>). When you cross the
              border of a Lazy route loaded on demand with React.lazy, the
              module "injects" its store slice hot into the main RootStore.
            </p>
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
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "2rem",
          }}
        >
          <div>
            <h3 style={{ marginTop: 0, color: "#f59e0b" }}>
              3. Advanced Memoized Selectors (Reselect)
            </h3>
            <p style={{ fontSize: "0.875rem", color: "#94a3b8" }}>
              Views ask for filtered arrays. If you calculate a `.filter()` in
              the `useSelector()`, you return a new memory Array. This makes
              <strong>React think the array always changed</strong> and
              invalidates children forcing colossal re-renders.
              <br />
              <br />
              RTK incorporates <code>createSelector</code> (Reselect), where the
              cache is only broken if the underlying IDs were provably mutated.
            </p>
          </div>

          <div
            style={{
              backgroundColor: "var(--card-bg)",
              padding: "1.5rem",
              borderRadius: "6px",
              border: "1px solid var(--border-color)",
            }}
          >
            <h4 style={{ color: "#b45309", marginTop: 0 }}>
              📌 Enterprise Summary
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
                <strong>Barrels index.ts:</strong> Review your strategy. They
                reduce giant imports, but if they circulary export the WHOLE app
                they corrupt Tree Shaking.
              </li>
              <li>
                <strong>Incremental Deployments:</strong> Separate UI from
                infrastructure, using Slices allows turning on a new refactor
                based on Feature Flags.
              </li>
              <li>
                <strong>Performance Tests:</strong> Slow Thunks (due to backend
                or giant JSON parser) will block the UI thread. Use Web Workers
                if a request returns 50MB that needs parsing.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
