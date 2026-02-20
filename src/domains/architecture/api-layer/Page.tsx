// ==========================================
// ANTIPATTERN: In-component Fetch
// ==========================================
// Calling standard fetch directly inside custom hooks or components scattered across
// the codebase. It duplicates code on how to append tokens, handle 401s, retry mechanisms, etc.

const InComponentFetchAntipattern = () => (
  <pre
    style={{
      backgroundColor: "#1e293b",
      color: "#f8fafc",
      padding: "1rem",
      borderRadius: "4px",
      fontSize: "0.8rem",
    }}
  >
    {`// Scattered across 40 different files
const fetchUsers = async () => {
  const token = localStorage.getItem('token');
  const res = await fetch('https://api.mycorp.com/v1/users', {
    headers: { Authorization: \`Bearer \${token}\` }
  });
  if (res.status === 401) {
    // Logout logic duplicated in every file
    localStorage.removeItem('token');
    window.location.href = '/login';
  }
  return res.json();
}`}
  </pre>
);

// ==========================================
// SOLUTION: API Interceptor Layer (e.g., Axios)
// ==========================================
// Centralizing the communication protocol. The entire app communicates with an
// "ApiClient" singleton. The interceptor intercepts every request before it leaves
// and every response before it reaches the component.

const ApiInterceptorSolution = () => (
  <pre
    style={{
      backgroundColor: "#1e293b",
      color: "#f8fafc",
      padding: "1rem",
      borderRadius: "4px",
      fontSize: "0.8rem",
    }}
  >
    {`// src/shared/api/httpClient.ts
import axios from 'axios';

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000 // Fails fast
});

// Request Interceptor: Append logic globally BEFORE sending
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = \`Bearer \${token}\`;
  
  // Custom Analytics header? Added perfectly in one place!
  config.headers['X-App-Version'] = '1.2.0';
  return config;
});

// Response Interceptor: Deal with global infrastructure errors globally
apiClient.interceptors.response.use(
  (response) => {
    // Maybe we want to unwrap nested { data: [] } here
    return response.data;
  },
  (error) => {
    // Global 401 Logout
    if (error.response?.status === 401) {
      store.dispatch(logoutAction()); // Redux magic
    }
    // Global 500 Toast
    if (error.response?.status >= 500) {
      toast.error("Internal Server Error");
    }
    return Promise.reject(error);
  }
);`}
  </pre>
);

export default function ApiLayerPage() {
  return (
    <div>
      <h1>B1.3.4 — API Layer & Interceptors</h1>
      <p>
        Decoupling networking rules from business components into a core
        Gateway.
      </p>

      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}
      >
        <div
          style={{
            backgroundColor: "var(--card-bg)",
            padding: "1.5rem",
            borderRadius: "8px",
            boxShadow: "none",
          }}
        >
          <h3 style={{ marginTop: 0, color: "#b91c1c" }}>
            🚫 The Scattered Antipattern
          </h3>
          <p style={{ fontSize: "0.875rem", color: "#94a3b8" }}>
            If you change the token schema or need to add a "Retry mechanism" on
            timeouts, you will have to grep and modify 200 files.
          </p>
          <InComponentFetchAntipattern />
        </div>

        <div
          style={{
            backgroundColor: "var(--card-bg)",
            padding: "1.5rem",
            borderRadius: "8px",
            boxShadow: "none",
          }}
        >
          <h3 style={{ marginTop: 0, color: "#047857" }}>
            ✅ The Centralized Gateway
          </h3>
          <p style={{ fontSize: "0.875rem", color: "#94a3b8" }}>
            The app only knows about `apiClient.get()`. How the sausage is made
            (Auth headers, Retries, Refresh Tokens) is hidden in the
            interceptor.
          </p>
          <ApiInterceptorSolution />
        </div>
      </div>
    </div>
  );
}
