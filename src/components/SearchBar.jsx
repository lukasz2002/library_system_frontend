import "../App.css";
import searchIcon from "../assets/search.svg";
import arrowDown from "../assets/arrow-down.svg";

function SearchBar({ placeholder }) {
  return (
    <div className="relative w-98 hidden md:block">
      <div className="absolute inset-y-0 left-0 flex items-center gap-2 pl-6">
        <img src={searchIcon} alt="Search" />
        <img src={arrowDown} alt="Search" />
      </div>

      <input
        type="text"
        placeholder={placeholder}
        className="w-full py-2 pl-18 pr-4 border border-black/40 rounded-3xl bg-gray-50 
           focus:ring-2 focus:ring-blue-400 focus:outline-none placeholder-black/40"
      />
    </div>
  );
}

export default SearchBar;
