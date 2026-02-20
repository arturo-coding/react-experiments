import React, { useState } from "react";

// ==========================================
// ANTIPATTERN: Prop Explosion (Inheritance-like)
// ==========================================
// A component that tries to do everything by receiving 40 different props.
// It's brittle, hard to read, and impossible to extend without adding more props.
const ComplexModalAntipattern = ({
  isOpen,
  onClose,
  title,
  content,
  showFooter,
  confirmText,
  onConfirm,
  cancelText,
  isDanger,
}: any) => {
  if (!isOpen) return null;
  return (
    <div
      style={{
        border: "1px solid var(--border-color)",
        padding: "1rem",
        marginBottom: "1rem",
        backgroundColor: "var(--card-bg)",
      }}
    >
      <h4 style={{ margin: "0 0 1rem 0" }}>🚫 {title}</h4>
      <p>{content}</p>
      {showFooter && (
        <div style={{ display: "flex", gap: "0.5rem", marginTop: "1rem" }}>
          <button onClick={onClose}>{cancelText}</button>
          <button
            onClick={onConfirm}
            style={{
              backgroundColor: isDanger ? "red" : "blue",
              color: "white",
            }}
          >
            {confirmText}
          </button>
        </div>
      )}
    </div>
  );
};

// ==========================================
// SOLUTION: Composition (Compound Components / Children)
// ==========================================
// We break the component into smaller, composable pieces.
// The consumer decides what goes inside and how it's arranged.

const Modal = ({
  isOpen,
  children,
}: {
  isOpen: boolean;
  children: React.ReactNode;
}) => {
  if (!isOpen) return null;
  return (
    <div
      style={{
        border: "1px solid var(--primary-color)",
        padding: "1rem",
        backgroundColor: "var(--card-bg)",
        borderRadius: "8px",
      }}
    >
      {children}
    </div>
  );
};

Modal.Header = ({
  children,
  onClose,
}: {
  children: React.ReactNode;
  onClose: () => void;
}) => (
  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      borderBottom: "1px solid #10b981",
      paddingBottom: "0.5rem",
      marginBottom: "1rem",
    }}
  >
    <h4 style={{ margin: 0, color: "#047857" }}>✅ {children}</h4>
    <button
      onClick={onClose}
      style={{ cursor: "pointer", background: "none", border: "none" }}
    >
      ✖
    </button>
  </div>
);

Modal.Body = ({ children }: { children: React.ReactNode }) => (
  <div style={{ marginBottom: "1rem" }}>{children}</div>
);

Modal.Footer = ({ children }: { children: React.ReactNode }) => (
  <div
    style={{
      display: "flex",
      gap: "0.5rem",
      justifyContent: "flex-end",
      borderTop: "1px solid #10b981",
      paddingTop: "1rem",
    }}
  >
    {children}
  </div>
);

export default function CompositionPage() {
  const [isOpenBad, setIsOpenBad] = useState(false);
  const [isOpenGood, setIsOpenGood] = useState(false);

  return (
    <div>
      <h1>B1.3.2 — Component Composition</h1>
      <p>
        Avoiding the "Prop Explosion" by favoring composition over
        configuration.
      </p>

      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}
      >
        {/* BAD SIDE */}
        <div
          style={{
            backgroundColor: "var(--card-bg)",
            padding: "1.5rem",
            borderRadius: "8px",
            boxShadow: "none",
          }}
        >
          <h3>Configuration via Props</h3>
          <p style={{ fontSize: "0.875rem", color: "#94a3b8" }}>
            We pass every possible variability as a prop. What if we want a
            select input in the body? We'd need to add `bodyInputType` prop.
          </p>
          <button
            onClick={() => setIsOpenBad(true)}
            style={{ padding: "0.5rem", marginBottom: "1rem" }}
          >
            Open Bad Modal
          </button>

          <ComplexModalAntipattern
            isOpen={isOpenBad}
            onClose={() => setIsOpenBad(false)}
            title="Delete User?"
            content="Are you absolutely sure about this? This cannot be undone."
            showFooter={true}
            cancelText="Nevermind"
            confirmText="Yes, delete"
            onConfirm={() => alert("Deleted!")}
            isDanger={true}
          />
        </div>

        {/* GOOD SIDE */}
        <div
          style={{
            backgroundColor: "var(--card-bg)",
            padding: "1.5rem",
            borderRadius: "8px",
            boxShadow: "none",
          }}
        >
          <h3>Composition via Children</h3>
          <p style={{ fontSize: "0.875rem", color: "#94a3b8" }}>
            Using the Compound Component pattern. The parent (`Modal`) holds
            state/context, while children (`Modal.Header`, etc.) provide
            structure.
          </p>
          <button
            onClick={() => setIsOpenGood(true)}
            style={{ padding: "0.5rem", marginBottom: "1rem" }}
          >
            Open Good Modal
          </button>

          <Modal isOpen={isOpenGood}>
            <Modal.Header onClose={() => setIsOpenGood(false)}>
              Delete User?
            </Modal.Header>
            <Modal.Body>
              <p>Are you absolutely sure about this?</p>
              {/* Oh wait, we wanted an input here? Easy! We just put it here since it accepts ANY children! */}
              <input
                type="text"
                placeholder="Type DELETE to confirm..."
                style={{ padding: "0.5rem", width: "100%" }}
              />
            </Modal.Body>
            <Modal.Footer>
              <button
                onClick={() => setIsOpenGood(false)}
                style={{ padding: "0.5rem" }}
              >
                Cancel
              </button>
              <button
                onClick={() => alert("Deleted!")}
                style={{
                  padding: "0.5rem",
                  backgroundColor: "red",
                  color: "white",
                  border: "none",
                }}
              >
                Confirm Deletion
              </button>
            </Modal.Footer>
          </Modal>
        </div>
      </div>
    </div>
  );
}
