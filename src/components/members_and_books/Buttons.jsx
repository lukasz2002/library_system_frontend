import "../../App.css";

function Buttons({ onOpen, onDelete }) {
  return (
    <div className="flex gap-2">
      <button
        className="px-4 py-1 bg-gray-200 text-white rounded-lg"
        onClick={onOpen}
      >
        Edit
      </button>
      <button
        className="px-4 py-1 bg-red-200 text-white rounded-lg"
        onClick={onDelete}
      >
        Delete
      </button>
    </div>
  );
}

export default Buttons;
