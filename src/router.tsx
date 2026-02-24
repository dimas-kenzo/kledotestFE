import { createBrowserRouter } from "react-router-dom";
import FilterPage from "./routes/FilterPage";
import { regionLoader } from "./loaders/regionLoader";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <FilterPage />,
    loader: regionLoader,
  },
]);