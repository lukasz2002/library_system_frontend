import "../../App.css";
import searchIcon from "../../assets/search.svg";

function SearchBar({ name }) {
  return (
    <div className="relative w-50 md:w-87">
      <input
        type="text"
        placeholder={`Search ${name}`}
        className="w-full py-2 pl-4 pr-10 border border-black/40 rounded-3xl bg-gray-50 
           focus:ring-2 focus:ring-blue-400 focus:outline-none placeholder-black/40"
      />
      <div className="absolute inset-y-0 right-0 flex items-center pr-4">
        <img src={searchIcon} alt="Search" />
      </div>
    </div>
  );
}

export default SearchBar;
