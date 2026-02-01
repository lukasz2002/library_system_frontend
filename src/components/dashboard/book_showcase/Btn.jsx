import "../../../App.css";

function Btn({ buttonContext, buttonTitle, context, setContext }) {
  const styles =
    context === buttonContext
      ? "bg-(--color-green-200) text-white"
      : "text-black/40 border border-black/40";

  return (
    <button
      onClick={() => setContext(buttonContext)}
      className={`px-2 py-1 rounded-2xl font-medium ${styles}`}
    >
      {buttonTitle}
    </button>
  );
}

export default Btn;
