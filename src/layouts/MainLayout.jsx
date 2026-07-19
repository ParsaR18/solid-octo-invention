import { Outlet } from "react-router-dom";
import Header from "../components/common/Header";

const MainLayout = () => {
  return (
    <>
      <Header />
      <div className="container mt-4">
        <Outlet />
      </div>
    </>
  );
};

export default MainLayout;
