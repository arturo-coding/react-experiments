import { Provider, useSelector, useDispatch } from "react-redux";
import {
  configureStore,
  createSlice,
  createAsyncThunk,
} from "@reduxjs/toolkit";

// ==========================================
// MIDDLEWARE SIMULATION (Thunks)
// ==========================================

// MOCK API: Simulates a backend request with latency
const fakeFetchTasks = async (reject: boolean) => {
  return new Promise<{ id: string; title: string }[]>((resolve, _reject) => {
    setTimeout(() => {
      if (reject) _reject(new Error("Network Error!"));
      else
        resolve([
          { id: "1", title: "Learn Redux Thunk" },
          { id: "2", title: "Improve Testing" },
        ]);
    }, 1500);
  });
};

// 1. THE THUNK: An "Action Creator" that returns an asynchronous function.
// The Redux Toolkit Middleware intercepts it, executes it, and dispatches
// .pending, .fulfilled or .rejected actions automatically.
export const fetchTasksThunk = createAsyncThunk(
  "tasks/fetchTasks",
  async (shouldFail: boolean, { rejectWithValue }) => {
    try {
      const data = await fakeFetchTasks(shouldFail);
      return data; // .fulfilled payload
    } catch (err: any) {
      return rejectWithValue(err.message); // .rejected payload
    }
  },
);

// 2. THE REDUCER THAT LISTENS TO THE THUNK
const tasksSlice = createSlice({
  name: "tasks",
  initialState: {
    data: [] as any[],
    status: "idle" as "idle" | "loading" | "failed" | "success",
    error: null as string | null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasksThunk.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchTasksThunk.fulfilled, (state, action) => {
        state.status = "success";
        state.data = action.payload; // The resolved data
      })
      .addCase(fetchTasksThunk.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string; // The rejectWithValue message
      });
  },
});

const thunkStore = configureStore({
  reducer: { tasks: tasksSlice.reducer },
});

// ==========================================
// UI COMPONENT
// ==========================================
const ThunkDemoApp = () => {
  const { data, status, error } = useSelector((state: any) => state.tasks);
  const dispatch = useDispatch<any>(); // We use <any> for didactic simplicity, ideally AppDispatch.

  return (
    <div
      style={{
        backgroundColor: "#f8fafc",
        padding: "1.5rem",
        borderRadius: "8px",
        border: "1px solid #cbd5e1",
      }}
    >
      <h3 style={{ marginTop: 0 }}>Async Flow: Thunks</h3>
      <p style={{ fontSize: "0.875rem", color: "#94a3b8" }}>
        The component only dispatches an intent{" "}
        <code>dispatch(fetchTasksThunk())</code>. All the orchestration
        (loading, success, error) is handled by the Middleware outside the
        component.
      </p>

      <div style={{ display: "flex", gap: "1rem", marginBottom: "1.5rem" }}>
        <button
          onClick={() => dispatch(fetchTasksThunk(false))}
          disabled={status === "loading"}
          style={{
            padding: "0.5rem 1rem",
            background: "#3b82f6",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: status === "loading" ? "wait" : "pointer",
          }}
        >
          {status === "loading" ? "Loading..." : "Fetch Tasks (Success)"}
        </button>

        <button
          onClick={() => dispatch(fetchTasksThunk(true))}
          disabled={status === "loading"}
          style={{
            padding: "0.5rem 1rem",
            background: "#ef4444",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: status === "loading" ? "wait" : "pointer",
          }}
        >
          {status === "loading" ? "Loading..." : "Fetch Tasks (Force Error)"}
        </button>
      </div>

      <div
        style={{
          padding: "1rem",
          backgroundColor: "var(--card-bg)",
          borderRadius: "4px",
          minHeight: "80px",
          border: "1px solid #e2e8f0",
        }}
      >
        <strong>Current status:</strong>{" "}
        <span
          style={{
            color:
              status === "failed"
                ? "#ef4444"
                : status === "success"
                  ? "#10b981"
                  : "#3b82f6",
          }}
        >
          {status.toUpperCase()}
        </span>
        <br />
        <br />
        {status === "failed" && (
          <span style={{ color: "#ef4444" }}>Error: {error}</span>
        )}
        {status === "success" && (
          <ul style={{ margin: "0.5rem 0", paddingLeft: "1.5rem" }}>
            {data.map((item: any) => (
              <li key={item.id}>{item.title}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

// ==========================================
// MAIN PAGE B1.2.4
// ==========================================
export default function MiddlewarePage() {
  return (
    <div>
      <h1>B1.2.4 — Middlewares and Async Side Effects (Thunks)</h1>
      <p>Moving async mutability from useEffect to the Store.</p>

      <div
        style={{
          backgroundColor: "var(--card-bg)",
          padding: "1.5rem",
          borderRadius: "8px",
          boxShadow: "none",
        }}
      >
        <Provider store={thunkStore}>
          <ThunkDemoApp />
        </Provider>

        <div
          style={{
            marginTop: "2.5rem",
            padding: "1.5rem",
            backgroundColor: "#fef3c7",
            borderRadius: "8px",
            border: "1px solid var(--border-color)",
          }}
        >
          <h4 style={{ color: "#92400e", marginTop: 0 }}>
            📌 Why take the Fetch out of the UI useEffect?
          </h4>
          <ul
            style={{
              margin: 0,
              paddingLeft: "1.5rem",
              fontSize: "0.875rem",
              color: "#b45309",
              lineHeight: 1.5,
            }}
          >
            <li>
              <strong>Testability:</strong> You can test the error/success state
              logic of your Thunk without mounting a single DOM element.
            </li>
            <li>
              <strong>Reusability:</strong> If page A and page B need to fetch
              users, the thunk is already made and standardized. The component
              just "dispatches the order".
            </li>
            <li>
              <strong>Clean Architecture:</strong> The UI becomes dumb and
              declarative. It only presents data that the Store dictates exists.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
