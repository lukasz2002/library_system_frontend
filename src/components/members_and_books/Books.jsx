import "../../App.css";
import MembersAndBooks from "./MembersAndBooks.jsx";
import bookIcon from "../../assets/books-white-icon.svg";

function Books() {
  const info = {
    title: "Book",
    dsc: "To add books and view the books",
    svg: bookIcon,
  };

  return <MembersAndBooks data={info} />;
}

export default Books;
