import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";

const Layout = () => {
  return (
    <div className="flex w-full">
      <Sidebar />
      <div className="flex-1">
        <Header />
        <div className="mt-10 ml-10 w-[95vw] bg-black">
        <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Layout;
