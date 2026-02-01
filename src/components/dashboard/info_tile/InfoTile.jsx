import "../../../App.css";

function InfoTile({ title, quantity, statistics, isCurrency }) {
  const colors = statistics.includes("+")
    ? "bg-(--color-green-100) text-(--color-green-200)"
    : "bg-(--color-red-100) text-(--color-red-200)";

  return (
    <div className="col-span-1 row-span-1 bg-white border border-black/10 rounded-sm flex flex-col justify-between">
      <div className="ml-6 mt-6">
        <p className="font-medium text-black/40">{title}</p>
      </div>
      <div className="flex items-start ml-6 mb-6">
        <p className="text-3xl font-medium">{`${quantity}${
          isCurrency ? "PLN" : ""
        }`}</p>
        <p className={`ml-2 px-2 py-1 rounded-2xl ${colors}`}>{statistics}</p>
      </div>
    </div>
  );
}

export default InfoTile;
