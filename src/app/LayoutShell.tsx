import { NavLink, Outlet } from "react-router-dom";
import "./layout.css";

export function LayoutShell() {
  return (
    <div className="layout-shell">
      <aside className="sidebar">
        <h2>React Senior Lab</h2>
        <nav>
          <div className="nav-group">
            <h3>Block 1.1: Rendering</h3>
            <NavLink
              to="/rendering/vdom-keys"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              B1.1.1 - vDOM & Keys
            </NavLink>
            <NavLink
              to="/rendering/render-vs-rerender"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              B1.1.2 - Render vs Re-render
            </NavLink>
            <NavLink
              to="/rendering/avoid-rerenders"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              B1.1.3 - Avoid Re-renders
            </NavLink>
            <NavLink
              to="/rendering/memoization"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              B1.1.4 - Memoization
            </NavLink>
            <NavLink
              to="/rendering/effects"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              B1.1.5 - Effects Antipatterns
            </NavLink>
            <NavLink
              to="/rendering/side-effects"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              B1.1.6 - Side Effects
            </NavLink>
          </div>

          <div className="nav-group">
            <h3>Block 1.2: State</h3>
            <NavLink
              to="/state-management/redux-vs-context"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              B1.2.1 - Redux vs Context
            </NavLink>
            <NavLink
              to="/state-management/normalization"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              B1.2.2 - Normalization
            </NavLink>
            <NavLink
              to="/state-management/store-domains"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              B1.2.3 - Store Domains
            </NavLink>
            <NavLink
              to="/state-management/middleware"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              B1.2.4 - Middleware (Thunks)
            </NavLink>
            <NavLink
              to="/state-management/data-flow"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              B1.2.5 - Predictable Data Flow
            </NavLink>
            <NavLink
              to="/state-management/scalability"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              B1.2.6 - Scalability
            </NavLink>
          </div>

          <div className="nav-group">
            <h3>Block 1.3: Architecture</h3>
            <NavLink
              to="/architecture/domain-structure"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              B1.3.1 - Domain Structure
            </NavLink>
            <NavLink
              to="/architecture/composition"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              B1.3.2 - Composition
            </NavLink>
            <NavLink
              to="/architecture/separation"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              B1.3.3 - Separation of Concerns
            </NavLink>
            <NavLink
              to="/architecture/api-layer"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              B1.3.4 - API Layer
            </NavLink>
            <NavLink
              to="/architecture/micro-frontends"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              B1.3.5 - Micro-Frontends
            </NavLink>
            <NavLink
              to="/architecture/design-system"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              B1.3.6 - Design System
            </NavLink>
            <NavLink
              to="/architecture/error-boundaries"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              B1.3.7 - Error Boundaries
            </NavLink>
          </div>
        </nav>
      </aside>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
