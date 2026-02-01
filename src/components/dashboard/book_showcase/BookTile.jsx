import "../../../App.css";

function BookTile({ title, author, isAvailable }) {
  const availabilityStyles = isAvailable
    ? "bg-(--color-green-100) text-(--color-green-200)"
    : "bg-(--color-red-100) text-(--color-red-200)";
  return (
    <div className="mx-4 py-2  not-last:border-b border-black/10">
      <h3 className="font-semibold">{title}</h3>
      <p className="py-1 text-black/40">{author}</p>

      <p className={`w-fit px-2 rounded-2xl font-medium ${availabilityStyles}`}>
        {isAvailable ? "Available" : "Not Available"}
      </p>
    </div>
  );
}

export default BookTile;
