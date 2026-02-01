import { useState } from "react";
import api from "../../../api";

export default function BookReturnModal({ onCancel, setRows, recordId }) {
  const [bookCondition, setBookCondition] = useState("ok");

  const updateReturnedAt = (id, newreturnedAt) => {
    setRows((prev) =>
      prev.map((item) =>
        item.rows.id === id
          ? {
              ...item,
              showButtons: false,
              rows: {
                ...item.rows,
                returnedAt: newreturnedAt,
              },
            }
          : item
      )
    );
  };

  const formatDate = (dateString) => {
    const formattedDate = dateString
      ? new Date(dateString).toISOString().split("T")[0]
      : "N/A";
    return formattedDate;
  };

  const returnBook = async (id) => {
    try {
      const payload = {
        lost: bookCondition === "lost",
        damaged: bookCondition === "damaged",
      };
      // const res = await axios.patch(
      //   `http://localhost:3000/api/loan/${id}/return`,
      //   payload,
      //   { withCredentials: true }
      // );
      const res = await api.patch(`/loan/${id}/return`, payload);
      const returnedAt = formatDate(res.data.returnedAt);
      updateReturnedAt(id, returnedAt);
      alert("Book return successful.");
      onCancel();
    } catch (err) {
      if (err.response.status === 401 || err.response.status === 403) {
        return;
      }
      if (err.response) {
        alert(err.response.data.message || `Failed to renew loan.`);
      } else {
        alert("Server not responding");
      }
    }
  };

  return (
    <div className="absolute w-72 bg-white z-50 right-4 sm:right-0 sm:-left-74 top-12 sm:top-0 rounded-lg border border-black/10 p-2">
      <div className="flex justify-between">
        <p className="">Book condition:</p>

        <select
          value={bookCondition}
          onChange={(e) => setBookCondition(e.target.value)}
          className="border border-black-10 rounded-sm"
        >
          <option value="ok">Alright</option>
          <option value="lost">Lost</option>
          <option value="damaged">Damaged</option>
        </select>
      </div>
      <div className="flex justify-end gap-2 mt-4">
        <button
          onClick={() => returnBook(recordId)}
          className="rounded-lg px-3 py-1 text-white bg-gray-200"
        >
          Return Book
        </button>
        <button
          onClick={onCancel}
          className="rounded-lg px-3 py-1 text-white bg-red-200"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
