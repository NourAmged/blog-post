import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import LoginPage from "./pages/Login/LoginPage.tsx";

import { createBrowserRouter, RouterProvider } from "react-router";

import "./index.css";
import App from "./App.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "login",
    element: <LoginPage />,
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
