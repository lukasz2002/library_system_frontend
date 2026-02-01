import { useState } from "react";
import api from "../../../api";

export default function RenewalModal({ onCancel, setRows, recordId }) {
  const [days, setDays] = useState("7");

  const updateDueAtRows = (id, newDueAt) => {
    setRows((prev) =>
      prev.map((item) =>
        item.rows.id === id
          ? {
              ...item,
              rows: {
                ...item.rows,
                dueAt: newDueAt,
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

  const renewLoan = async (id) => {
    try {
      // const res = await axios.patch(
      //   `http://localhost:3000/api/loan/${id}/due-date`,
      //   { extendByDays: days },
      //   { withCredentials: true }
      // );

      const res = await api.patch(`/loan/${id}/due-date`, {
        extendByDays: days,
      });

      const dueAt = formatDate(res.data.dueAt);
      updateDueAtRows(id, dueAt);
      alert("Renwal successful.");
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

  //sm:right-auto sm:left-1/2 sm:-translate-x-1/2
  return (
    <div className="absolute w-72 bg-white z-50 right-4 sm:right-0 sm:-left-74 top-12 sm:top-0 rounded-lg border border-black/10 p-2">
      <div className="flex justify-between">
        <p className="">Renew loan for another:</p>

        <select
          value={days}
          onChange={(e) => setDays(e.target.value)}
          className="border border-black-10 rounded-sm"
        >
          <option value="7">7 days</option>
          <option value="14">14 days</option>
        </select>
      </div>
      <div className="flex justify-end gap-2 mt-4">
        <button
          onClick={() => renewLoan(recordId)}
          className="rounded-lg px-3 py-1 text-white bg-gray-200"
        >
          Add Renewal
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
