import { useState } from "react";

export default function VdomKeysPage() {
  const [items, setItems] = useState([
    { id: "a", name: "Element A" },
    { id: "b", name: "Element B" },
    { id: "c", name: "Element C" },
  ]);

  const [useIndexAsKey, setUseIndexAsKey] = useState(true);

  return (
    <div>
      <h1>B1.1.1 — Virtual DOM and Reconciliation Process</h1>

      <div
        style={{
          backgroundColor: "var(--card-bg)",
          padding: "1.5rem",
          borderRadius: "8px",
          boxShadow: "none",
        }}
      >
        <h3>Demo: Interactive List</h3>
        <p
          style={{
            color: "#94a3b8",
            fontSize: "0.875rem",
            marginBottom: "1rem",
          }}
        >
          <strong>Objective:</strong> Demonstrate why using the array index as a{" "}
          <code>key</code> causes visual bugs and internal state issues.
        </p>

        <div style={{ marginBottom: "1rem" }}>
          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              cursor: "pointer",
            }}
          >
            <input
              type="checkbox"
              checked={useIndexAsKey}
              onChange={(e) => setUseIndexAsKey(e.target.checked)}
            />
            <span>
              Use array <code>index</code> as key (Antipattern)
            </span>
          </label>
        </div>

        <ul style={{ listStyle: "none", padding: 0 }}>
          {items.map((item, index) => {
            // ANTIPATTERN: Using "index" as key if the list can change its order.
            // SOLUTION: Use a unique stable ID like "item.id".
            const itemKey = useIndexAsKey ? index : item.id;

            return (
              <li
                key={itemKey}
                style={{
                  marginBottom: "0.5rem",
                  display: "flex",
                  gap: "1rem",
                  alignItems: "center",
                }}
              >
                <span style={{ width: "100px", fontWeight: 500 }}>
                  {item.name}
                </span>
                {/* 
                  The input has its own internal native browser state.
                  If React gets confused by incorrect keys, it will preserve this input
                  with a different element, mixing the visual information.
                */}
                <input
                  type="text"
                  placeholder="Type something here..."
                  style={{
                    padding: "0.5rem",
                    border: "1px solid #d1d5db",
                    borderRadius: "4px",
                  }}
                />
              </li>
            );
          })}
        </ul>

        <div style={{ marginTop: "1.5rem", display: "flex", gap: "0.5rem" }}>
          <button
            onClick={() => setItems([...items].reverse())}
            style={{
              padding: "0.5rem 1rem",
              backgroundColor: "#3b82f6",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontWeight: 500,
            }}
          >
            Reverse Order
          </button>

          <button
            onClick={() =>
              setItems([
                {
                  id: Math.random().toString(36).substring(7),
                  name: `New ${items.length + 1}`,
                },
                ...items,
              ])
            }
            style={{
              padding: "0.5rem 1rem",
              backgroundColor: "var(--primary-color)",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontWeight: 500,
            }}
          >
            Insert at Top
          </button>
        </div>
      </div>
    </div>
  );
}
