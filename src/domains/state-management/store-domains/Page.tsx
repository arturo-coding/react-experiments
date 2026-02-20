import { Provider, useSelector } from "react-redux";
import { configureStore, createSlice } from "@reduxjs/toolkit";

// ==========================================
// DOMAIN-BASED STORE SIMULATION (Enterprise)
// ==========================================
// In a real project, these slices live in the folder of their respective domains (e.g. src/domains/tasks/model/tasksSlice.ts)
// BUT the final combining store lives in /src/app/store/

// DOMAIN 1: USER (AUTH)
const authSlice = createSlice({
  name: "auth",
  initialState: { userId: "123", role: "admin" },
  reducers: {},
});

// DOMAIN 2: PROJECTS (Core Business 1)
const projectsSlice = createSlice({
  name: "projects",
  initialState: {
    entities: { p1: { id: "p1", name: "Alpha" } } as Record<
      string,
      { id: string; name: string }
    >,
  },
  reducers: {},
});

// DOMAIN 3: TASKS (Core Business 2)
const tasksSlice = createSlice({
  name: "tasks",
  initialState: {
    entities: {
      t1: {
        id: "t1",
        title: "System Design",
        projectId: "p1",
        assignee: "123",
      },
    },
  },
  reducers: {},
});

// The central combiner: Assembled from the top down importing reducers by feature.
// Each domain has "ownership" of its piece of state, avoiding the hell
// of a 2000-line mega-reducer.
const rootStore = configureStore({
  reducer: {
    auth: authSlice.reducer,
    projects: projectsSlice.reducer,
    tasks: tasksSlice.reducer,
  },
});

type RootState = ReturnType<typeof rootStore.getState>;

// ==========================================
// SELECTORS (Cross-Domain)
// ==========================================
// This selector merges 3 branches (Auth + Tasks + Projects).
// It belongs to the "UI" layer, or it's a "Cross-Domain Feature Selector".
const selectUserDashboard = (state: RootState) => {
  const user = state.auth;
  // Only the user's task
  const userTask = Object.values(state.tasks.entities).find(
    (t) => t.assignee === user.userId,
  );
  // The project name of that task
  const projectId = userTask ? userTask.projectId : null;
  const projectName = projectId
    ? state.projects.entities[projectId as keyof typeof state.projects.entities]
        ?.name
    : "N/A";

  return {
    role: user.role,
    currentTaskTitle: userTask ? userTask.title : "Free",
    projectName: projectName,
  };
};

const DashboardWidget = () => {
  const dashboard = useSelector(selectUserDashboard);

  return (
    <div
      style={{
        backgroundColor: "#f1f5f9",
        padding: "1.5rem",
        borderRadius: "8px",
        border: "1px solid #cbd5e1",
      }}
    >
      <h3 style={{ marginTop: 0 }}>Mega-Dashboard (Cross-Domain)</h3>
      <p style={{ fontSize: "0.875rem", color: "#475569" }}>
        This widget takes data from the Auth slice, compares it with the Tasks
        slice, and gets the name from the Projects slice.
      </p>
      <ul>
        <li>
          <strong>User Role:</strong> {dashboard.role}
        </li>
        <li>
          <strong>Active Task:</strong> {dashboard.currentTaskTitle}
        </li>
        <li>
          <strong>Project:</strong> {dashboard.projectName}
        </li>
      </ul>
    </div>
  );
};

// ==========================================
// MAIN PAGE B1.2.3
// ==========================================
export default function StoreDomainsPage() {
  return (
    <div>
      <h1>B1.2.3 — Redux Domain Structure</h1>
      <p>
        Breaking the state monolith and dividing it by features (Feature-Sliced
        Design).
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
          {/* DOMAINS EXPLANATION */}
          <div>
            <h3>What goes in each Slice?</h3>
            <pre
              style={{
                backgroundColor: "#1e293b",
                color: "#f8fafc",
                padding: "1rem",
                borderRadius: "4px",
                fontSize: "0.8rem",
                overflowX: "auto",
              }}
            >
              {`// /src/domains/auth/authSlice.ts
export const authReducer = ...

// /src/domains/tasks/tasksSlice.ts
export const tasksReducer = ...

// /src/app/store.ts
export const store = configureStore({
  reducer: {
    auth: authReducer,
    tasks: tasksReducer
  }
})`}
            </pre>
            <p style={{ fontSize: "0.875rem", color: "#94a3b8" }}>
              In this way we avoid circular dependencies. A domain should never
              import another "sibling" domain to modify it (e.g. tasks modifying
              projects). Only the central Store or Thunks know the big picture
              of the tree and cross boundaries.
            </p>
          </div>

          <Provider store={rootStore}>
            <DashboardWidget />
          </Provider>
        </div>
      </div>
    </div>
  );
}
