import api from "../../api.jsx";
import { useNavigate } from "react-router-dom";
import logoutIcon from "../../assets/logout.svg";
import NavbarOption from "./NavbarOption.jsx";
import dashboardWhiteIcon from "../../assets/dashboard-white-icon.svg";
import dashboardGrayIcon from "../../assets/dashboard-gray-icon.svg";
import membersWhiteIcon from "../../assets/members-white-icon.svg";
import membersGrayIcon from "../../assets/members-gray-icon.svg";
import booksWhiteIcon from "../../assets/books-white-icon.svg";
import booksGrayIcon from "../../assets/books-gray-icon.svg";

const navbarOptions = [
  {
    name: "Dashboard",
    path: "/dashboard",
    svgWhite: dashboardWhiteIcon,
    svgGray: dashboardGrayIcon,
  },
  {
    name: "Members",
    path: "/members",
    svgWhite: membersWhiteIcon,
    svgGray: membersGrayIcon,
  },
  {
    name: "Books",
    path: "/books",
    svgWhite: booksWhiteIcon,
    svgGray: booksGrayIcon,
  },
];
const navbarOptionsHTML = navbarOptions.map((navbarOption) => (
  <NavbarOption
    key={navbarOption.name}
    name={navbarOption.name}
    path={navbarOption.path}
    svgWhite={navbarOption.svgWhite}
    svgGray={navbarOption.svgGray}
  />
));

function Navbar() {
  const navigate = useNavigate();

  const logout = async () => {
    try {
      await api.post("/auth/logout");

      localStorage.removeItem("token");

      navigate("/login");
    } catch (err) {
      console.error("Logout failed:", err);
      alert("Logout failed, try again.");
    }
  };

  return (
    <nav className="sticky top-20 h-[calc(100vh-80px)] z-40 w-[225px] min-w-[225px] hidden lg:flex flex-col justify-between border-r border-black/10">
      <div className="mt-4">{navbarOptionsHTML}</div>
      <div className=" px-5 py-5">
        <button
          onClick={logout}
          className="flex w-full py-2 hover:cursor-pointer"
        >
          <img src={logoutIcon} alt="logout icon." />
          <p className="pl-2 text-center text-black opacity-40 font-medium">
            Logout
          </p>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
