import { useState, useEffect } from "react";
import api from "../../../api";
import "../../../App.css";

const memberBasicInfo = [
  { text: "First Name", name: "firstName", value: "" },
  { text: "Last Name", name: "lastName", value: "" },
  { text: "Address - Number", name: "addressNumber", value: "" },
  { text: "Address - Street", name: "addressStreet", value: "" },
  { text: "Address - City", name: "addressCity", value: "" },
  { text: "Address - Country", name: "addressCountry", value: "" },
  { text: "Address Email", name: "addressEmail", type: "email", value: "" },
  { text: "Phone Number", name: "phoneNumber", value: "" },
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

function EditForm({ id, title, onUpdated }) {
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

  const getOne = async (id) => {
    try {
      const endpoint = title === "Member" ? "users" : "books";

      // const res = await axios.get(
      //   `http://localhost:3000/api/${endpoint}/${id}`,
      //   {
      //     withCredentials: true,
      //   }
      // );

      const res = await api.get(`/${endpoint}/${id}`);

      const data = res.data;

      const mapped = (title === "Member" ? memberBasicInfo : bookBasicInfo).map(
        (field) => {
          let value = data[field.name] ?? "";

          if (
            title !== "Member" &&
            data.location &&
            field.name in data.location
          ) {
            value = data.location[field.name] ?? "";
          }

          return {
            ...field,
            value,
          };
        }
      );

      setFormData(mapped);
    } catch (err) {
      if (err.response.status === 401 || err.response.status === 403) {
        return;
      }
      if (err.response) {
        alert(err.response.data.message || "Failed to fetch data");
      } else {
        alert("Server not responding");
      }
    }
  };

  useEffect(() => {
    if (id) {
      getOne(id);
    }
  }, [id]);

  const formHTML = formData.map((data) => (
    <div key={data.name}>
      <label className="font-medium">
        {data.text}
        <input
          name={data.name}
          type={"type" in data ? data.type : "text"}
          className="block w-full border px-3 py-2 rounded placeholder-black/40"
          value={data.value}
          onChange={handleChange}
          placeholder={data.value}
          required
        />
      </label>
    </div>
  ));

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {};
    formData.forEach((f) => {
      if (["aisle", "bookcase", "shelf", "shelfPosition"].includes(f.name)) {
        if (!payload.location) payload.location = {};
        payload.location[f.name] = f.value;
      } else {
        payload[f.name] = f.value;
      }
    });

    try {
      const endpoint = title === "Member" ? "users" : "books";

      // const res = await axios.put(
      //   `http://localhost:3000/api/${endpoint}/${id}`,
      //   payload,
      //   { withCredentials: true }
      // );

      const res = await api.put(`/${endpoint}/${id}`, payload);

      const updated = title === "Member" ? res.data.user : res.data.book;

      onUpdated(updated);
      setSuccessMessage("Update successful!");
    } catch (err) {
      if (err.response.status === 401 || err.response.status === 403) {
        return;
      }
      if (err.response) alert(err.response.data.message);
      else alert("Server not responding");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col justify-between h-full gap-8"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4 sm:px-8">
        {formHTML}
      </div>
      <div className="flex justify-between">
        <div></div>
        <div className="flex gap-2">
          {successMessage && (
            <div className="text-green-200 mt-2">{successMessage}</div>
          )}
          <input
            type="submit"
            className="px-3 py-1 rounded bg-green-200 text-white"
            value="Save"
          />
        </div>
      </div>
    </form>
  );
}

export default EditForm;
