// Importamos el proveedor de rutas de react-router-dom para habilitar la navegación dentro de la app
import { RouterProvider } from "react-router-dom";
// Importamos nuestro objeto enrutador pre-configurado que contiene todas las rutas
import { router } from "./routes.tsx";

/**
 * COMPONENTE RAIZ (ROOT APP)
 * Este es el componente principal que encierra toda nuestra aplicación.
 */
// Definimos y exportamos el componente App como una arrow function (función flecha)
export const App = () => {
  // Retornamos el RouterProvider, inyectándole nuestro enrutador
  return <RouterProvider router={router} />;
};
