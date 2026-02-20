// Import necessary React hooks for state and context management
import { useState, createContext, useContext } from "react";
// Import a custom hook that counts how many times a component renders
import { useRenderCount } from "../../../shared/lib/useRenderCount";

// Context to demonstrate re-renders (repaints) triggered by a Context Provider
// Create the context with a default value of "light"
const ThemeContext = createContext<"light" | "dark">("dark");

/**
 * CHILD COMPONENT (ISOLATED)
 * This component does not receive state props, but it will still re-render
 * if its Parent or Grandparent re-renders without apparent reason (if not memoized).
 */
// Define the component as an arrow function instead of a function declaration
const ChildComponent = () => {
  // Get the render count to display it in the UI for educational purposes
  const renders = useRenderCount();

  // Return the JSX structure (user interface) of the component
  return (
    // div container with inline styles to format the component
    <div
      style={{
        padding: "1rem", // 1 rem internal spacing
        border: "1px solid #d1d5db", // Solid gray border
        borderRadius: "4px", // Rounded corners
        marginTop: "1rem", // Top margin
      }}
    >
      {/* Secondary component title */}
      <h4>Child Component</h4>
      {/* Paragraph to display repaints without default margin */}
      <p style={{ margin: 0 }}>
        {/* Text showing the exact number of renders */}
        Renders: <strong>{renders}</strong>
      </p>
      {/* 
        Even though this child doesn't use new props, React will repaint it 
        by default if the parent repaints (cascade propagation of renders).
      */}
      {/* Explanatory help text */}
      <p style={{ fontSize: "0.8rem", color: "#94a3b8" }}>
        Re-renders every time the Parent or Grandparent changes.
      </p>
    </div>
  );
};

/**
 * COMPONENT CASE: CONTEXT CONSUMER
 * This component only subscribes to the "theme" context.
 * If the context changes, it will be forced to re-render.
 */
// Arrow function definition for this consumer component
const ContextConsumerChild = () => {
  // Subscribe to ThemeContext changes using the useContext hook
  const theme = useContext(ThemeContext);
  // Call our render counter hook
  const renders = useRenderCount();

  // Return the rendered JSX
  return (
    // div container that changes background color based on the consumed theme
    <div
      style={{
        padding: "1rem", // Inner space
        border: "1px solid #d1d5db", // Visible border to delimit the component
        borderRadius: "4px", // Smoothed corners
        marginTop: "1rem", // Top separation
        backgroundColor: theme === "dark" ? "#374151" : "white", // Dark background if theme is "dark"
        color: theme === "dark" ? "white" : "black", // White text if theme is "dark"
      }}
    >
      {/* Component header */}
      <h4>Child Subscribed to Context</h4>
      {/* Render statistics paragraph */}
      <p style={{ margin: 0 }}>
        {/* Numerical value of repaints */}
        Renders: <strong>{renders}</strong>
      </p>
      {/* Paragraph indicating the current theme */}
      <p
        style={{
          fontSize: "0.8rem", // Reduced font size
          color: theme === "dark" ? "#d1d5db" : "#6b7280", // Adjusted color depending on the theme
        }}
      >
        {/* Show the value consumed from the Provider */}
        Current Theme: {theme}
      </p>
    </div>
  );
};

/**
 * PARENT COMPONENT
 * Manages its own local state. When changing its state, it will force a re-render
 * of itself and all of its child components.
 */
// Transformed to an arrow function cleanly
const ParentComponent = () => {
  // Local state to count user actions and trigger repaints
  const [count, setCount] = useState(0);
  // Global counter of the times this component itself has been rendered
  const renders = useRenderCount();

  // Return the visual representation of the parent
  return (
    // Parent container box with a blue border
    <div
      style={{
        padding: "1.5rem", // Wide internal spacing
        border: "2px solid #3b82f6", // Thicker blue border
        borderRadius: "8px", // More rounded borders
        marginBottom: "1.5rem", // Bottom margin to separate it from those below
      }}
    >
      {/* Main title of the parent component */}
      <h3>Parent Component (Local State)</h3>
      {/* Flex container to align items in a row */}
      <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
        {/* Button that modifies the local state 'count'. This causes the Parent and its children to re-render */}
        <button
          // Increments the state value every time it's clicked
          onClick={() => setCount((prev) => prev + 1)}
          style={{
            padding: "0.5rem 1rem", // Button padding
            background: "#3b82f6", // Blue button background
            color: "white", // White text
            border: "none", // No default borders
            borderRadius: "4px", // Oval borders
            cursor: "pointer", // "Hand" type cursor to indicate interaction
          }}
        >
          {/* Show the count value on the button */}
          Increment ({count})
        </button>
        {/* Tag indicating how many times the parent has been repainted */}
        <span>
          Parent Renders: <strong>{renders}</strong>
        </span>
      </div>

      {/* Render the child component. Even though it doesn't receive props or depend on 'count', it will be repainted due to the cascade. */}
      <ChildComponent />
    </div>
  );
};

/**
 * MAIN PAGE / GRANDPARENT (Global scope demonstration)
 * Controls the context provider and contains the explanatory components.
 */
// We use an arrow function for the main page component, so "export default" changes a bit
const RenderVsRerenderPage = () => {
  // State injected into the Provider, which will force renders for all consumers
  // listening to this context.
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  // Render counter to see the repaints of the root component (Grandparent)
  const renders = useRenderCount();

  // Main page rendering function
  return (
    // Global page container
    <div>
      {/* Page title */}
      <h1>B1.1.2 — Render vs Re-render</h1>
      {/* Brief description of the goal of this example */}
      <p>
        Understanding why React repaints the UI: Local State, Context, and
        Parent Cascade.
      </p>

      {/* 
        The Theme Provider injects the current value of 'theme' to any component below
        that uses `useContext`. Every time 'theme' changes, all consumers will be repainted.
      */}
      {/* We provide the value of 'theme' via Provider */}
      <ThemeContext.Provider value={theme}>
        {/* Main container card with shadow */}
        <div
          style={{
            background: "var(--card-bg)", // General white background
            padding: "1.5rem", // Extra spacing
            borderRadius: "8px", // Soft corners
            boxShadow: "none", // Light box shadow for card effect
          }}
        >
          {/* Flex container for the tree title and general counter */}
          <div
            style={{
              display: "flex", // Enabled Flexbox
              justifyContent: "space-between", // Space between elements to the edges
              alignItems: "center", // Vertical alignment to the middle
              marginBottom: "1rem", // Bottom margin
            }}
          >
            {/* Card title */}
            <h2>Root Tree</h2>
            {/* Show total renders of the main page */}
            <span>
              Root Page Renders: <strong>{renders}</strong>
            </span>
          </div>

          {/* Wrapper for the theme control button */}
          <div style={{ marginBottom: "1rem" }}>
            {/* Button to force re-render for all consumers of this context */}
            <button
              // Toggles between 'light' and 'dark' state
              onClick={() =>
                setTheme((prev) => (prev === "light" ? "dark" : "light"))
              }
              style={{
                padding: "0.5rem 1rem", // Button padding
                background: "#1f2937", // Very dark gray color
                color: "white", // White text
                border: "none", // No border
                borderRadius: "4px", // Rounded corners
                cursor: "pointer", // Pointer appears
              }}
            >
              Change Theme (Context)
            </button>
          </div>

          {/* Two-column grid to put components side-by-side */}
          <div
            style={{
              display: "grid", // Grid layout
              gridTemplateColumns: "1fr 1fr", // Two columns of the same size
              gap: "1rem", // Space between columns
            }}
          >
            {/* Parent component that manages its own local 'count' value. Clicking here repaints the parent and what's below, but not the page above. */}
            <ParentComponent />

            {/* This div is at the Grandparent level (top level) but CONTAINS a Context consumer. */}
            <div
              style={{
                padding: "1.5rem", // Internal spacing
                border: "2px solid #10b981", // Green border
                borderRadius: "8px", // Curved borders
                marginBottom: "1.5rem", // Separation from bottom
              }}
            >
              {/* We call it "Uncle" visually to separate it */}
              <h3>"Uncle" Component</h3>
              {/* Explanatory paragraph about this intermediate component */}
              <p
                style={{
                  fontSize: "0.9rem", // Slightly smaller font
                  color: "#94a3b8", // Medium gray
                  marginBottom: "0.5rem", // Bottom space
                }}
              >
                This component does not manage local state, but contains
                children that consume React Context.
              </p>
              {/* Here we call the consumer. It gets repainted only if the context value mutates. */}
              <ContextConsumerChild />
            </div>
          </div>

          {/* Box with mustard yellow background to display summary/criteria information */}
          <div
            style={{
              marginTop: "2rem", // Margin on top to isolate the area
              padding: "1rem", // Normal padding
              backgroundColor: "#fef3c7", // Light amber/yellow background
              borderRadius: "6px", // Fine curves
              color: "#92400e", // High contrast text color with yellow
            }}
          >
            {/* Summary header */}
            <h4>📌 Decision Criteria</h4>
            {/* List without default markers (margin and padding overridden) */}
            <ul style={{ margin: 0, paddingLeft: "1.5rem" }}>
              {/* List item clarifying Parent Render */}
              <li>
                <strong>Parent render:</strong> If a parent renders, the
                children do too. Unless you use <code>React.memo()</code>.
              </li>
              {/* List item clarifying State Render */}
              <li>
                <strong>State render:</strong> Calling a setter like{" "}
                <code>setCount</code> will put the component (and its children)
                into the render queue.
              </li>
              {/* List item clarifying Context Render */}
              <li>
                <strong>Context render:</strong> Any component with{" "}
                <code>useContext(Ctx)</code> will force a re-render if the{" "}
                <code>value</code> provided to the Provider changes.
              </li>
            </ul>
          </div>
        </div>
      </ThemeContext.Provider>
    </div>
  );
};

// Default export our component transformed into an arrow function
export default RenderVsRerenderPage;
