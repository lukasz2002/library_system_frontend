import { useState, useEffect } from "react";
import "../../App.css";
import api from "../../api.jsx";
import Row from "./Row.jsx";
import CustomModal from "./CustomModal.jsx";
import EditModal from "./edit/EditModal.jsx";

function Body({ title, rows, setRows }) {
  const [openAdd, setOpenAdd] = useState(false);
  const [currentId, setCurrentId] = useState("");
  // const [rows, setRows] = useState([]);

  const handleUpdated = (updatedItem) => {
    setRows((prev) =>
      prev.map((row) => {
        if (Array.isArray(row)) return row;

        const rowId = row.id;

        if (rowId !== updatedItem.id) {
          return row;
        }

        if (title === "Member") {
          return {
            id: rowId,
            firstName: updatedItem.firstName,
            email: updatedItem.addressEmail,
            phone: updatedItem.phoneNumber,
          };
        }

        return {
          id: rowId,
          isbn: updatedItem.isbn,
          title: updatedItem.title,
          author: updatedItem.author,
          publisher: updatedItem.publisher,
          status: updatedItem.status,
        };
      })
    );
  };

  function handleEditClick(id) {
    setCurrentId(id);
    setOpenAdd(true);
  }

  const handleDelete = async (id) => {
    try {
      const endpoint = title === "Member" ? "users" : "books";

      // await axios.delete(`http://localhost:3000/api/${endpoint}/${id}`, {
      //   withCredentials: true,
      // });
      await api.delete(`/${endpoint}/${id}`);

      setRows((prev) => prev.filter((row) => row.id !== id));

      alert("Deleted successfully");
    } catch (err) {
      if (err.response) {
        if (err.response.status === 401 || err.response.status === 403) {
          return;
        }
        alert(err.response.data.message || "Delete failed");
      } else {
        alert("Server not responding");
      }
    }
  };

  const getData = async (e) => {
    try {
      const endpoint = title === "Member" ? "users" : "books";
      // const res = await axios.get(`http://localhost:3000/api/${endpoint}`, {
      //   withCredentials: true,
      // });
      const res = await api.get(`/${endpoint}`);

      const updatedRows = res.data.map((row) => {
        if (title === "Member") {
          return {
            id: row.id,
            firstName: row.firstName,
            email: row.addressEmail,
            phone: row.phoneNumber,
          };
        }

        return {
          id: row.id,
          isbn: row.isbn,
          title: row.title,
          author: row.author,
          publisher: row.publisher,
          status: row.status,
        };
      });
      setRows(updatedRows);
    } catch (err) {
      if (err.response.status === 401 || err.response.status === 403) {
        return;
      }
      if (err.response) {
        console.error("API ERROR:", err.response.data);
        alert(err.response.data.message || "Request failed");
      } else if (err.request) {
        console.error("NO RESPONSE:", err.request);
        alert("Server not responding");
      } else {
        console.error("SETUP ERROR:", err.message);
        alert("Something went wrong");
      }
    }
  };

  useEffect(() => {
    const load = async () => {
      await getData();
    };

    load();
  }, []);

  let columns =
    title === "Member"
      ? ["Member ID", "Member", "Email", "Phone Number"]
      : ["ISBN", "Title", "Author", "Publisher", "Status"];
  columns.push("Action");

  const columnLength = columns.length;

  const theadHTML = columns.map((colName) => (
    <th key={colName} className="py-1 text-left">
      {colName}
    </th>
  ));

  return (
    <div className="flex-1 min-h-0 overflow-auto mx-2 md:mx-8 mb-2 md:mb-8 border border-black/10 rounded-sm bg-white">
      <table
        className={`w-full table-fixed mt-4 mx-2`}
        style={{ minWidth: `${columnLength * 200}px` }}
      >
        <thead className="border-b border-black/10">
          <tr>{theadHTML}</tr>
        </thead>
        <tbody className="text-black/40 font-medium">
          <tr className="h-4"></tr>
          {rows.map((row) => (
            <Row
              key={row.id}
              row={row}
              title={title}
              onDelete={handleDelete}
              onEdit={handleEditClick}
            />
          ))}
        </tbody>
      </table>
      <CustomModal open={openAdd} onClose={() => setOpenAdd(false)}>
        <EditModal
          onClose={() => setOpenAdd(false)}
          id={currentId}
          title={title}
          onUpdated={handleUpdated}
        />
      </CustomModal>
    </div>
  );
}

export default Body;
