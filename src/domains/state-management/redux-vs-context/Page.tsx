import React, { useState, createContext, useContext } from "react";
import { configureStore, createSlice } from "@reduxjs/toolkit";
import { Provider, useSelector, useDispatch } from "react-redux";
import { useRenderCount } from "../../../shared/lib/useRenderCount";

// ==========================================
// EXAMPLE 1: CONTEXT API (The scaling problem)
// ==========================================
const ThemeAuthContext = createContext({
  theme: "dark",
  user: null as string | null,
  toggleTheme: () => {},
  login: (_u: string) => {},
});

const ContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState("dark");
  const [user, setUser] = useState<string | null>(null);

  // Underlying problem: If `theme`, `user` or another function changes,
  // EVERY CONSUMER of ThemeAuthContext will re-render because the `value` object is regenerated.
  return (
    <ThemeAuthContext.Provider
      value={{
        theme,
        user,
        toggleTheme: () =>
          setTheme((prev) => (prev === "dark" ? "light" : "dark")),
        login: (u) => setUser(u),
      }}
    >
      {children}
    </ThemeAuthContext.Provider>
  );
};

const ContextOnlyThemeConsumer = () => {
  const { theme, toggleTheme } = useContext(ThemeAuthContext);
  const renders = useRenderCount();
  return (
    <div
      style={{
        padding: "1rem",
        border: "1px solid #d1d5db",
        borderRadius: "4px",
        marginTop: "1rem",
        background: theme === "dark" ? "#374151" : "white",
        color: theme === "dark" ? "white" : "black",
      }}
    >
      <h4>Theme Consumer (Context)</h4>
      <p style={{ margin: 0, fontSize: "0.8rem" }}>
        Renders: <strong>{renders}</strong>
      </p>
      <button
        onClick={toggleTheme}
        style={{ marginTop: "0.5rem", padding: "0.5rem" }}
      >
        Change Theme
      </button>
    </div>
  );
};

const ContextOnlyUserConsumer = () => {
  const { user, login } = useContext(ThemeAuthContext);
  const renders = useRenderCount();
  return (
    <div
      style={{
        padding: "1rem",
        border: "1px solid #d1d5db",
        borderRadius: "4px",
        marginTop: "1rem",
      }}
    >
      <h4>User Consumer (Context)</h4>
      <p style={{ margin: 0, fontSize: "0.8rem" }}>
        Renders: <strong>{renders}</strong>
      </p>
      {user ? (
        <p>User: {user}</p>
      ) : (
        <button
          onClick={() => login("arturo_dev")}
          style={{ padding: "0.5rem" }}
        >
          Login
        </button>
      )}
      <p style={{ fontSize: "0.7rem", color: "#ef4444" }}>
        💡 Note: Notice how this component re-renders when you change the theme,
        even though it doesn't consume the theme visually! Context couples the
        tree.
      </p>
    </div>
  );
};

// ==========================================
// EXAMPLE 2: REDUX TOOLKIT (Selective Subscriptions)
// ==========================================
const uiSlice = createSlice({
  name: "ui",
  initialState: { theme: "dark", user: null as string | null },
  reducers: {
    toggleTheme: (state) => {
      state.theme = state.theme === "dark" ? "light" : "dark";
    },
    loginUser: (state, action) => {
      state.user = action.payload;
    },
  },
});

const store = configureStore({
  reducer: { ui: uiSlice.reducer },
});

const ReduxOnlyThemeConsumer = () => {
  // useSelector only subscribes to this specific primitive state slice.
  // If `user` changes, this component DOES NOT repaint.
  const theme = useSelector((state: any) => state.ui.theme);
  const dispatch = useDispatch();
  const renders = useRenderCount();

  return (
    <div
      style={{
        padding: "1rem",
        border: "1px solid var(--primary-color)",
        borderRadius: "4px",
        marginTop: "1rem",
        background: theme === "dark" ? "#064e3b" : "#ecfdf5",
        color: theme === "dark" ? "white" : "#064e3b",
      }}
    >
      <h4>Theme Consumer (Redux)</h4>
      <p style={{ margin: 0, fontSize: "0.8rem" }}>
        Renders: <strong>{renders}</strong>
      </p>
      <button
        onClick={() => dispatch(uiSlice.actions.toggleTheme())}
        style={{ marginTop: "0.5rem", padding: "0.5rem" }}
      >
        Change Theme
      </button>
    </div>
  );
};

const ReduxOnlyUserConsumer = () => {
  const user = useSelector((state: any) => state.ui.user);
  const dispatch = useDispatch();
  const renders = useRenderCount();

  return (
    <div
      style={{
        padding: "1rem",
        border: "1px solid var(--primary-color)",
        borderRadius: "4px",
        marginTop: "1rem",
      }}
    >
      <h4>User Consumer (Redux)</h4>
      <p style={{ margin: 0, fontSize: "0.8rem" }}>
        Renders: <strong>{renders}</strong>
      </p>
      {user ? (
        <p>User: {user}</p>
      ) : (
        <button
          onClick={() => dispatch(uiSlice.actions.loginUser("arturo_dev"))}
          style={{ padding: "0.5rem" }}
        >
          Login
        </button>
      )}
      <p style={{ fontSize: "0.7rem", color: "#059669" }}>
        💡 Note: If you change the theme above, this component stays intact.
      </p>
    </div>
  );
};

// ==========================================
// MAIN PAGE B1.2.1
// ==========================================
export default function ReduxVsContextPage() {
  return (
    <div>
      <h1>B1.2.1 — Redux vs Context API (Usage Criteria)</h1>
      <p>
        Deciding with architectural and performance criteria, without fanaticism
        for "magic state".
      </p>

      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}
      >
        {/* CONTEXT SIDE */}
        <div
          style={{
            backgroundColor: "var(--card-bg)",
            padding: "1.5rem",
            borderRadius: "8px",
            boxShadow: "none",
          }}
        >
          <h3 style={{ marginTop: 0 }}>Scenario 1: Complex Context API</h3>
          <p style={{ fontSize: "0.875rem", color: "#94a3b8" }}>
            Useful for transient DI (Themes, simple Auth Provider), it's a
            horror for states that change all the time (like a form draft or
            WebSockets) due to its render broadcasting.
          </p>
          <ContextProvider>
            <ContextOnlyThemeConsumer />
            <ContextOnlyUserConsumer />
          </ContextProvider>
        </div>

        {/* REDUX SIDE */}
        <div
          style={{
            backgroundColor: "var(--card-bg)",
            padding: "1.5rem",
            borderRadius: "8px",
            boxShadow: "none",
          }}
        >
          <h3 style={{ marginTop: 0 }}>Scenario 2: Redux Toolkit</h3>
          <p style={{ fontSize: "0.875rem", color: "#94a3b8" }}>
            Granular node-level subscriptions. If a large object changes in a
            branch you don't observe, React doesn't care. It's predictable and
            ideal for complex Data Flow.
          </p>
          <Provider store={store}>
            <ReduxOnlyThemeConsumer />
            <ReduxOnlyUserConsumer />
          </Provider>
        </div>
      </div>

      <div
        style={{
          marginTop: "2.5rem",
          padding: "1.5rem",
          backgroundColor: "#e0e7ff",
          borderRadius: "8px",
          border: "1px solid #c7d2fe",
        }}
      >
        <h4 style={{ color: "#3730a3", marginTop: 0 }}>
          📌 Quick Decision Matrix
        </h4>
        <table
          style={{
            width: "100%",
            fontSize: "0.875rem",
            textAlign: "left",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr style={{ borderBottom: "1px solid #a5b4fc" }}>
              <th style={{ padding: "0.5rem" }}>Strategy</th>
              <th style={{ padding: "0.5rem" }}>Ideal Use Case</th>
              <th style={{ padding: "0.5rem" }}>Worst Use Case</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: "1px solid #e0e7ff" }}>
              <td style={{ padding: "0.5rem" }}>
                <strong>Local State</strong>
              </td>
              <td style={{ padding: "0.5rem" }}>
                Dropdowns, IsOpen, Intermediate Forms.
              </td>
              <td style={{ padding: "0.5rem" }}>
                5-level prop drilling for a single function.
              </td>
            </tr>
            <tr style={{ borderBottom: "1px solid #e0e7ff" }}>
              <td style={{ padding: "0.5rem" }}>
                <strong>Context API</strong>
              </td>
              <td style={{ padding: "0.5rem" }}>
                Themes, Session Data, Feature Flags.
              </td>
              <td style={{ padding: "0.5rem" }}>
                Storing shopping carts, Real-time chat.
              </td>
            </tr>
            <tr>
              <td style={{ padding: "0.5rem" }}>
                <strong>Redux/Zustand</strong>
              </td>
              <td style={{ padding: "0.5rem" }}>
                Interconnected Domains, Thunks, Transversal Persistence.
              </td>
              <td style={{ padding: "0.5rem" }}>
                Saving general `isModalOpen` if only used by one page.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
