import { NavLink } from "react-router-dom";
import "../../App.css";

function NavbarDropdownOption({ name, path, svgWhite, svgGray, setOpen }) {
  const base =
    "flex items-center mx-2 mt-4 py-2 rounded-sm hover:cursor-pointer font-medium";
  const active = "bg-(--color-green-200) text-white";
  const inactive = "text-black/40";

  return (
    <NavLink
      to={path}
      className={({ isActive }) => `${base} ${isActive ? active : inactive}`}
      onClick={() => setOpen(false)}
    >
      {({ isActive }) => (
        <>
          <img
            src={isActive ? svgWhite : svgGray}
            alt="icon"
            className="ml-4"
          />
          <p className="ml-2">{name}</p>
        </>
      )}
    </NavLink>
  );
}

export default NavbarDropdownOption;
