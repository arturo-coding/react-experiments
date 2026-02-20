import { createBrowserRouter } from "react-router-dom";
import { LayoutShell } from "./LayoutShell";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <LayoutShell />,
    children: [
      {
        index: true,
        element: (
          <div>
            <h1>React Senior Lab</h1>
            <p>Select a module from the sidebar to begin.</p>
          </div>
        ),
      },
      {
        path: "rendering/vdom-keys",
        lazy: async () => {
          const mod = await import("../domains/rendering/vdom-keys/Page");
          return { Component: mod.default };
        },
      },
      {
        path: "rendering/render-vs-rerender",
        lazy: async () => {
          const mod =
            await import("../domains/rendering/render-vs-rerender/Page");
          return { Component: mod.default };
        },
      },
      {
        path: "rendering/avoid-rerenders",
        lazy: async () => {
          const mod = await import("../domains/rendering/avoid-rerenders/Page");
          return { Component: mod.default };
        },
      },
      {
        path: "rendering/memoization",
        lazy: async () => {
          const mod = await import("../domains/rendering/memoization/Page");
          return { Component: mod.default };
        },
      },
      {
        path: "rendering/effects",
        lazy: async () => {
          const mod = await import("../domains/rendering/effects/Page");
          return { Component: mod.default };
        },
      },
      {
        path: "rendering/side-effects",
        lazy: async () => {
          const mod =
            await import("../domains/rendering/side-effects/Page.tsx");
          return { Component: mod.default };
        },
      },
      {
        path: "state-management/redux-vs-context",
        lazy: async () => {
          const mod =
            await import("../domains/state-management/redux-vs-context/Page");
          return { Component: mod.default };
        },
      },
      {
        path: "state-management/normalization",
        lazy: async () => {
          const mod =
            await import("../domains/state-management/normalization/Page");
          return { Component: mod.default };
        },
      },
      {
        path: "state-management/store-domains",
        lazy: async () => {
          const mod =
            await import("../domains/state-management/store-domains/Page");
          return { Component: mod.default };
        },
      },
      {
        path: "state-management/middleware",
        lazy: async () => {
          const mod =
            await import("../domains/state-management/middleware/Page");
          return { Component: mod.default };
        },
      },
      {
        path: "state-management/data-flow",
        lazy: async () => {
          const mod =
            await import("../domains/state-management/data-flow/Page");
          return { Component: mod.default };
        },
      },
      {
        path: "state-management/scalability",
        lazy: async () => {
          const mod =
            await import("../domains/state-management/scalability/Page");
          return { Component: mod.default };
        },
      },
      {
        path: "architecture/domain-structure",
        lazy: async () => {
          const mod =
            await import("../domains/architecture/domain-structure/Page");
          return { Component: mod.default };
        },
      },
      {
        path: "architecture/composition",
        lazy: async () => {
          const mod = await import("../domains/architecture/composition/Page");
          return { Component: mod.default };
        },
      },
      {
        path: "architecture/separation",
        lazy: async () => {
          const mod = await import("../domains/architecture/separation/Page");
          return { Component: mod.default };
        },
      },
      {
        path: "architecture/api-layer",
        lazy: async () => {
          const mod = await import("../domains/architecture/api-layer/Page");
          return { Component: mod.default };
        },
      },
      {
        path: "architecture/micro-frontends",
        lazy: async () => {
          const mod =
            await import("../domains/architecture/micro-frontends/Page");
          return { Component: mod.default };
        },
      },
      {
        path: "architecture/design-system",
        lazy: async () => {
          const mod =
            await import("../domains/architecture/design-system/Page");
          return { Component: mod.default };
        },
      },
      {
        path: "architecture/error-boundaries",
        lazy: async () => {
          const mod =
            await import("../domains/architecture/error-boundaries/Page");
          return { Component: mod.default };
        },
      },
    ],
  },
]);
