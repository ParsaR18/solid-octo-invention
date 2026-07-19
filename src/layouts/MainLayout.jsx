import { Outlet } from "react-router-dom";
import Header from "../components/common/Header";

const MainLayout = () => {
  return (
    <div className="app">
      <Header />
      <div className="container mt-4">
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;
