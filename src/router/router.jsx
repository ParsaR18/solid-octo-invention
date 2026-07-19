import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import FormulaDefinition from "../pages/FormulaDefinition";
// بقیه صفحات رو بعدا اضافه کن

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "formulas", element: <FormulaDefinition /> },
      // سایر صفحات...
    ],
  },
]);

export default router;
