import "../../../App.css";
import { useState, useEffect } from "react";
import api from "../../../api.jsx";
import Row from "../Row";
import xIcon from "../../../assets/x-icon.svg";
import SearchBar from "../../SearchBar.jsx";

function AddReservation({ onClose, userId, setRows }) {
  const [unavailableBooks, setUnavailableBooks] = useState([]);

  const getBooks = async () => {
    try {
      // const res = await axios.get(
      //   `http://localhost:3000/api/books/unavailable`,
      //   {
      //     withCredentials: true,
      //   }
      // );

      const res = await api.get("/books/unavailable");

      const updatedRows = res.data.map((row) => {
        return {
          rows: {
            id: row.id,
            isbn: row.isbn,
            title: row.title,
            author: row.author,
          },
          showButtons: true,
          buttons: [
            {
              title: "Choose",
              color: "gray",
              func: "chooseBookForReservation",
            },
          ],
        };
      });
      setUnavailableBooks(updatedRows);
    } catch (err) {
      if (err.response.status === 401 || err.response.status === 403) {
        return;
      }
      if (err.response) {
        alert(err.response.data.message || `Failed to get unavailable books.`);
      } else {
        alert("Server not responding");
      }
    }
  };

  useEffect(() => {
    getBooks();
  }, []);

  const columns = ["ISBN", "Title", "Author", "Action"];
  const columnLength = columns.length;

  const theadHTML = columns.map((colName) => (
    <th key={colName} className="py-1 text-left">
      {colName}
    </th>
  ));

  return (
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-center px-6 py-4 border-b border-black/10">
        <div></div>
        <div>
          <SearchBar placeholder="Search Ex. ISBN, title, Author" />
        </div>
        <div className="flex items-center">
          <button onClick={onClose}>
            <img src={xIcon} alt="Close icon" />
          </button>
        </div>
      </div>
      <div className="flex-1 min-h-0 mx-4 my-8 border border-black/10 rounded-sm overflow-auto">
        <table
          className={`w-full table-fixed mt-4 mx-2`}
          style={{ minWidth: `${columnLength * 200}px` }}
        >
          <thead className="border-b border-black/10">
            <tr>{theadHTML}</tr>
          </thead>
          <tbody className="text-black/40 font-medium">
            <tr className="h-4"></tr>
            {unavailableBooks.map((row, i) => (
              <Row
                key={i}
                row={row.rows}
                setRows={setRows}
                endpoint="bookUnavailable"
                showButtons={row.showButtons}
                buttons={row.buttons}
                userId={userId}
                onClose={onClose}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AddReservation;
