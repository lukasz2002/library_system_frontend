import { useEffect } from "react";

export default function CustomModal({ open, onClose, children }) {
  // Close on ESC key
  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape") onClose();
    }
    if (open) window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50"
      onClick={onClose} // close when clicking backdrop
    >
      <div
        className="bg-white border border-black/50 rounded-sm w-[90%] lg:w-[800px] h-[90%] max-h-[900px]"
        onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
      >
        {children}
      </div>
    </div>
  );
}
