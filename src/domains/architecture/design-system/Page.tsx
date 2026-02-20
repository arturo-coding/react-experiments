export default function DesignSystemPage() {
  return (
    <div>
      <h1>B1.3.6 — Building a Design System Foundation</h1>
      <p>
        Moving from inline styles & scattered CSS to Tokens and Reusable
        Components.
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
            <h3 style={{ marginTop: 0, color: "#4338ca" }}>
              1. Design Tokens (The Base)
            </h3>
            <p
              style={{
                fontSize: "0.875rem",
                color: "#94a3b8",
                marginBottom: "1rem",
              }}
            >
              The "Atoms" (colors, spacing, typography). Never hardcode
              `#3b82f6` in a component. Map it to a semantic variable like
              `--color-primary`. This allows effortless Theming (Dark Mode) down
              the line.
            </p>
            <pre
              style={{
                backgroundColor: "#1e293b",
                color: "#f8fafc",
                padding: "1rem",
                borderRadius: "4px",
                fontSize: "0.75rem",
                overflowX: "auto",
              }}
            >
              {`:root {
  /* Globals */
  --blue-500: #3b82f6;
  --spacing-md: 16px;
  
  /* Semantics */
  --color-primary: var(--blue-500);
  --color-bg: #ffffff;
  --color-text: #111827;
}

[data-theme='dark'] {
  --color-bg: #111827;
  --color-text: #f9fafb;
}`}
            </pre>
          </div>

          <div>
            <h3 style={{ marginTop: 0, color: "#db2777" }}>
              2. Headless Components & Accessibility
            </h3>
            <p
              style={{
                fontSize: "0.875rem",
                color: "#94a3b8",
                marginBottom: "1rem",
              }}
            >
              Building an accessible {"<Select>"} or {"<Dialog>"} with proper
              ARIA-roles, keyboard navigation, and focus trapping is notoriously
              hard. Instead of relying on heavy pre-styled libs (MUI),
              Enterprise leans on Headless UI (Radix, React Aria).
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
                <strong>Headless:</strong> Libs that provide 100% of the
                accessibility logic, but zero CSS.
              </li>
              <li>
                <strong>Styling:</strong> You apply your Design Tokens onto the
                headless structure (via Tailwind, CSS Modules, or Vanilla
                Extract).
              </li>
            </ul>
            <pre
              style={{
                backgroundColor: "#1e293b",
                color: "#f8fafc",
                padding: "1rem",
                borderRadius: "4px",
                fontSize: "0.75rem",
                overflowX: "auto",
                marginTop: "1rem",
              }}
            >
              {`// Pure logic (Radix UI) + Our Token Styles
<Dialog.Root>
  <Dialog.Overlay className="dialog-backdrop" />
  <Dialog.Content className="dialog-surface">
    <Dialog.Title>Accessible Title!</Dialog.Title>
  </Dialog.Content>
</Dialog.Root>`}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
