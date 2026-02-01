import { Outlet } from "react-router-dom";
import Navbar from "./navbar/Navbar.jsx";
import Header from "./Header.jsx";
import "../App.css";

function Layout() {
  return (
    <div className="flex flex-col">
      <Header />
      <div className="flex">
        <Navbar />
        <main className="flex-1 bg-gray-100 h-[calc(100vh-50px)] md:h-[calc(100vh-80px)] w-screen lg:w-[calc(100vw-225px)] overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Layout;
