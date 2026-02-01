import "../App.css";
import { NavLink } from "react-router-dom";
import NavbarDropdown from "./navbar/NavbarDropdown";
import SearchBar from "./SearchBar";

function Header() {
  const userName = localStorage.getItem("user");
  console.log(userName);
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-black/10 h-[50px] md:h-20">
      <div className="grid grid-cols-[min-content_1fr_min-content] h-full">
        <div className="flex items-center ml-6 mr-6">
          <NavLink to="/">
            <h1 className="text-2xl font-medium whitespace-nowrap">
              Library App
            </h1>
          </NavLink>
        </div>
        <div className="flex justify-center items-center">
          <SearchBar placeholder="Search Ex. ISBN, title, Author, Member, etc" />
        </div>
        <div className="flex items-center ml-6 mr-6">
          <p className="whitespace-nowrap text-black opacity-40 font-medium">
            {userName}
          </p>
          <NavbarDropdown />
        </div>
      </div>
    </header>
  );
}

export default Header;
