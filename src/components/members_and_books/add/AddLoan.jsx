import "../../../App.css";
import { useState } from "react";
import api from "../../../api";
import AddForm from "./AddForm";

function AddLoan({ onClose, setRows, userId, onRenew, onReturn }) {
  const title = "Lend a book";
  const [formData, setFormData] = useState([
    { text: "ISBN", name: "isbn", value: "" },
  ]);
  const [successMessage, setSuccessMessage] = useState("");

  const formatDate = (dateString) => {
    const formattedDate = dateString
      ? new Date(dateString).toISOString().split("T")[0]
      : "N/A";
    return formattedDate;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      userId: userId,
      bookIsbn: formData[0].value,
    };

    try {
      // const res = await axios.post("http://localhost:3000/api/loan", payload, {
      //   withCredentials: true,
      // });
      const res = await api.post("/loan", payload);

      onAdded(res.data.loan);
      setSuccessMessage("Added successfully!");
    } catch (err) {
      if (err.response.status === 401 || err.response.status === 403) {
        return;
      }
      alert(err.response?.data?.message || "Failed to create loan.");
    }
  };

  const onAdded = (item) => {
    const newRow = {
      rows: {
        id: item.id,
        isbn: item.isbn,
        borrowedAt: formatDate(item.borrowedAt),
        dueAt: formatDate(item.dueAt),
        returnedAt: formatDate(item.returnedAt),
        userId: item.userId,
      },
      showButtons: item.returnedAt === null,
      buttons: [
        {
          title: "Renew",
          color: "gray",
          onRenew: onRenew,
          type: "renew",
        },
        {
          title: "Return",
          color: "red",
          type: "return",
          onReturn: onReturn,
        },
      ],
    };

    setRows((prev) => [...prev, newRow]);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) =>
      prev.map((field) => (field.name === name ? { ...field, value } : field))
    );
  };

  return (
    <div className="overflow-y-auto h-full py-2 md:py-8 px-2 md:px-8">
      <AddForm
        formData={formData}
        title={title}
        onClose={onClose}
        handleSubmit={handleSubmit}
        handleChange={handleChange}
        successMessage={successMessage}
      />
    </div>
  );
}

export default AddLoan;
