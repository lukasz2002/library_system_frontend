import { useState } from "react";
import "../../../App.css";
import BookTile from "./BookTile.jsx";
import Btn from "./Btn.jsx";

function BooksShowcaseTile({ info }) {
  const [context, setContext] = useState("top"); // "top" or "new"

  const booksToDisplay = context === "top" ? info.topBooks : info.newArriavals;

  const booksToDisplayHTML = booksToDisplay.books.map((book) => (
    <BookTile
      key={book.title}
      title={book.title}
      author={book.author}
      isAvailable={book.isAvailable}
    />
  ));

  const btns = [
    {
      buttonContext: "top",
      buttonTitle: info.topBooks.buttonTitle,
    },
    {
      buttonContext: "new",
      buttonTitle: info.newArriavals.buttonTitle,
    },
  ];

  const btnsHTML = btns.map((btn, i) => (
    <Btn
      key={i}
      buttonContext={btn.buttonContext}
      buttonTitle={btn.buttonTitle}
      context={context}
      setContext={setContext}
    />
  ));

  return (
    <div className="col-span-1 sm:col-span-1 xl:col-span-1 row-span-2 flex flex-col bg-white border border-black/10 rounded-sm">
      <div className="h-auto flex ml-4 mt-4 gap-2">{btnsHTML}</div>

      <div className="flex-1 flex flex-col justify-center text-sm">
        {booksToDisplayHTML}
      </div>
    </div>
  );
}

export default BooksShowcaseTile;
