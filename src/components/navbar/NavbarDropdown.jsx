import { useState, useEffect, useRef } from "react";
import arrowDown from "../../assets/arrow-down.svg";
import logout from "../../assets/logout.svg";

import NavbarDropdownOption from "./NavbarDropdownOption.jsx";
import dashboardWhiteIcon from "../../assets/dashboard-white-icon.svg";
import dashboardGrayIcon from "../../assets/dashboard-gray-icon.svg";
import membersWhiteIcon from "../../assets/members-white-icon.svg";
import membersGrayIcon from "../../assets/members-gray-icon.svg";
import booksWhiteIcon from "../../assets/books-white-icon.svg";
import booksGrayIcon from "../../assets/books-gray-icon.svg";

const navbarOptions = [
  {
    name: "Dashboard",
    path: "/",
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

function NavbarDropdown() {
  const [open, setOpen] = useState(false);

  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && dropdownRef.current.contains(event.target)) {
        return;
      }

      if (buttonRef.current && buttonRef.current.contains(event.target)) {
        return;
      }

      setOpen(false);
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const navbarOptionsHTML = navbarOptions.map((navbarOption) => (
    <NavbarDropdownOption
      key={navbarOption.path}
      name={navbarOption.name}
      path={navbarOption.path}
      svgWhite={navbarOption.svgWhite}
      svgGray={navbarOption.svgGray}
      setOpen={setOpen}
    />
  ));

  return (
    <div className="relative inline-block text-left">
      {/* Trigger button */}
      <button
        ref={buttonRef}
        onClick={() => setOpen(!open)}
        className="flex lg:hidden justify-center items-center w-6 h-6"
      >
        <img src={arrowDown} alt="Drop down menu for options." className=" " />
      </button>

      {/* Menu items */}
      {open && (
        <div
          ref={dropdownRef}
          className="absolute right-0 mt-2 w-40 bg-white border rounded-lg shadow-lg z-50"
        >
          {navbarOptionsHTML}

          <button
            className="flex w-full my-4 py-2 hover:cursor-pointer"
            onClick={() => {
              setOpen(false);
              // add logout handler here
            }}
          >
            <img src={logout} alt="logout icon." className="ml-4" />
            <p className="pl-2 text-center text-black opacity-40 font-medium">
              Logout
            </p>
          </button>
        </div>
      )}
    </div>
  );
}

export default NavbarDropdown;
