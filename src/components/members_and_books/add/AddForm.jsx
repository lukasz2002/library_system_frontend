import { useState } from "react";

import "../../../App.css";

function AddForm({
  formData,
  title,
  onClose,
  handleSubmit,
  handleChange,
  successMessage,
}) {
  // const [form, setForm] = useState(
  //   Object.fromEntries(formData.map((data) => [data.name, ""]))
  // );

  // const handleChange = (e) => {
  //   setForm({
  //     ...form,
  //     [e.target.name]: e.target.value,
  //   });
  // };

  const formHTML = formData.map((data) => {
    const optionsHTML =
      data.type === "select" &&
      data.options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ));

    return (
      <div key={data.name}>
        <label className="font-medium">
          {data.text}
          {data.type === "select" ? (
            <select
              name={data.name}
              className="block w-full border px-3 py-2 rounded"
            >
              {optionsHTML}
            </select>
          ) : (
            <input
              name={data.name}
              type={"type" in data ? data.type : "text"}
              className="block w-full border px-3 py-2 rounded placeholder-black/40"
              value={data.value}
              onChange={handleChange}
              placeholder={`Pass ${data.text}`}
              required
            />
          )}
        </label>
      </div>
    );
  });

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col justify-between h-full gap-8"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4 sm:px-8">
        {formHTML}
      </div>
      <div className="flex justify-between">
        <div>
          {(title === "Book" || title === "Lend a book") && (
            <input
              type="button"
              className="px-3 py-1 rounded bg-gray-200 text-white"
              value="Scan the book"
            />
          )}
        </div>
        <div className="flex gap-2">
          {successMessage && (
            <div className="text-green-200 mt-2">{successMessage}</div>
          )}
          <input
            type="submit"
            className="px-3 py-1 rounded bg-green-200 text-white"
            value="Add"
          />

          <input
            type="button"
            className="px-3 py-1 rounded bg-red-300 text-white"
            onClick={onClose}
            value="Cancel"
          />
        </div>
      </div>
    </form>
  );
}

export default AddForm;
