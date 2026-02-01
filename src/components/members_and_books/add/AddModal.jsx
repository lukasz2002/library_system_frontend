import "../../../App.css";
import api from "../../../api";
import { useState } from "react";
import AddForm from "./AddForm";

const memberBasicInfo = [
  { text: "First Name", name: "firstName", value: "" },
  { text: "Last Name", name: "lastName", value: "" },
  { text: "Address - Number", name: "addressNumber", value: "" },
  { text: "Address - Street", name: "addressStreet", value: "" },
  { text: "Address - City", name: "addressCity", value: "" },
  { text: "Address - Country", name: "addressCountry", value: "" },
  { text: "Address Email", name: "addressEmail", type: "email", value: "" },
  { text: "Phone Number", name: "phoneNumber", value: "" },
  { text: "Password", name: "password", value: "", type: "password" },
];

const bookBasicInfo = [
  { text: "ISBN", name: "isbn", value: "" },
  { text: "Title", name: "title", value: "" },
  { text: "Author", name: "author", value: "" },
  { text: "Publisher", name: "publisher", value: "" },
  { text: "Year", name: "publishedYear", value: "" },
  { text: "Quantity", name: "quantity", value: "" },
  { text: "Aisle", name: "aisle", value: "" },
  { text: "Bookcase", name: "bookcase", value: "" },
  { text: "Shelf", name: "shelf", value: "" },
  { text: "Shelf Position", name: "shelfPosition", value: "" },
];

function AddModal({ onClose, title, rows, setRows }) {
  const [formData, setFormData] = useState(
    title === "Member" ? memberBasicInfo : bookBasicInfo
  );
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) =>
      prev.map((field) => (field.name === name ? { ...field, value } : field))
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {};

    formData.forEach((f) => {
      // payload[f.name] = f.value;

      if (["aisle", "bookcase", "shelf", "shelfPosition"].includes(f.name)) {
        if (!payload.location) payload.location = {};
        payload.location[f.name] = f.value;
      } else {
        payload[f.name] = f.value;
      }
    });

    try {
      // const res = await axios.post(
      //   `http://localhost:3000/api/${title === "Member" ? "users" : "books"}`,
      //   payload,
      //   {
      //     withCredentials: true,
      //   }
      // );
      const res = await api.post(
        `/${title === "Member" ? "users" : "books"}`,
        payload
      );

      const newItem = title === "Member" ? res.data.user : res.data.book;

      onAdded(newItem);
      setSuccessMessage("Added successfully!");
    } catch (err) {
      if (err.response.status === 401 || err.response.status === 403) {
        return;
      }
      alert(err.response?.data?.message || "Failed to add item");
    }
  };

  const onAdded = (item) => {
    const newRow =
      title === "Member"
        ? {
            id: item.id,
            firstName: item.firstName,
            email: item.addressEmail,
            phone: item.phoneNumber,
          }
        : {
            id: item.id,
            isbn: item.isbn,
            title: item.title,
            author: item.author,
            publisher: item.publisher,
            status: item.status,
          };

    setRows((prev) => [...prev, newRow]);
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

export default AddModal;
