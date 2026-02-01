import { NavLink } from "react-router-dom";
import "../../App.css";

function NavbarOption({ name, path, svgWhite, svgGray }) {
  const base =
    "flex items-center mx-4 mt-4 py-2 rounded-sm hover:cursor-pointer font-medium";
  const active = "bg-(--color-green-200) text-white";
  const inactive = "text-black/40";

  return (
    <NavLink
      to={path}
      className={({ isActive }) => `${base} ${isActive ? active : inactive}`}
    >
      {({ isActive }) => (
        <>
          <img
            src={isActive ? svgWhite : svgGray}
            alt="icon"
            className="ml-6"
          />
          <p className="ml-2">{name}</p>
        </>
      )}
    </NavLink>
  );
}

export default NavbarOption;
