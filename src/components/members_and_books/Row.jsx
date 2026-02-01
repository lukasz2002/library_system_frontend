import "../../App.css";
import Buttons from "./Buttons.jsx";
import EditButtons from "./edit/EditButtons.jsx";

function getStyles(text) {
  if (
    text === "Available" ||
    text === "PAID" ||
    text === "WAIVED" ||
    text === "ACTIVE" ||
    text === "EXPECTANCY" ||
    text === "FULFILLED"
  ) {
    return "text-green-200 bg-green-100 px-4 py-1 rounded-lg";
  } else if (
    text === "Unavailable" ||
    text === "NOT PAID" ||
    text === "CANCELLED" ||
    text === "EXPIRED"
  ) {
    return "text-red-200 bg-red-100 px-4 py-1 rounded-lg";
  }
  return "";
}

function Row({
  row,
  setRows,
  title,
  onDelete,
  onEdit,
  endpoint,
  showButtons,
  buttons,
  renewId,
  returnId,
  func,
  userId,
  onClose,
}) {
  // return (
  //   <tr>
  //     {row.map((cell, i) => (
  //       <td key={i} className="relative py-2">
  //         <span className={getStyles(cell)}>{cell}</span>
  //       </td>
  //     ))}
  //   </tr>
  // );
  return (
    <tr>
      {title === "Member" ? (
        <>
          <td className="relative py-2">
            <span className={getStyles(row.id)}>{row.id}</span>
          </td>
          <td className="relative py-2">
            <span className={getStyles(row.firstName)}>{row.firstName}</span>
          </td>
          <td className="relative py-2">
            <span className={getStyles(row.email)}>{row.email}</span>
          </td>
          <td className="relative py-2">
            <span className={getStyles(row.phone)}>{row.phone}</span>
          </td>
        </>
      ) : title === "Book" ? (
        <>
          <td className="relative py-2">
            <span className={getStyles(row.isbn)}>{row.isbn}</span>
          </td>
          <td className="relative py-2">
            <span className={getStyles(row.title)}>{row.title}</span>
          </td>
          <td className="relative py-2">
            <span className={getStyles(row.author)}>{row.author}</span>
          </td>
          <td className="relative py-2">
            <span className={getStyles(row.publisher)}>{row.publisher}</span>
          </td>
          <td className="relative py-2">
            <span className={getStyles(row.status)}>{row.status}</span>
          </td>
        </>
      ) : (
        ""
      )}

      {endpoint === "loan" ? (
        <>
          <td className="relative py-2">
            <span className={getStyles(row.isbn)}>{row.isbn}</span>
          </td>
          <td className="relative py-2">
            <span className={getStyles(row.borrowedAt)}>{row.borrowedAt}</span>
          </td>
          <td className="relative py-2">
            <span className={getStyles(row.dueAt)}>{row.dueAt}</span>
          </td>
          <td className="relative py-2">
            <span className={getStyles(row.returnedAt)}>{row.returnedAt}</span>
          </td>
        </>
      ) : endpoint === "reservation" ? (
        <>
          <td className="relative py-2">
            <span className={getStyles(row.isbn)}>{row.isbn}</span>
          </td>
          <td className="relative py-2">
            <span className={getStyles(row.reservedAt)}>{row.reservedAt}</span>
          </td>
          <td className="relative py-2">
            <span className={getStyles(row.status)}>{row.status}</span>
          </td>
          <td className="relative py-2">
            <span className={getStyles(row.expiryAt)}>{row.expiryAt}</span>
          </td>
        </>
      ) : endpoint === "fine" ? (
        <>
          <td className="relative py-2">
            <span className={getStyles(row.isbn)}>{row.isbn}</span>
          </td>
          <td className="relative py-2">
            <span className={getStyles(row.reason)}>{row.reason}</span>
          </td>
          <td className="relative py-2">
            <span
              className={getStyles(row.amount)}
            >{`${row.amount} ${row.currency}`}</span>
          </td>
          <td className="relative py-2">
            <span className={getStyles(row.status)}>{row.status}</span>
          </td>
        </>
      ) : endpoint === "bookUnavailable" ? (
        <>
          <td className="relative py-2">
            <span className={getStyles(row.isbn)}>{row.isbn}</span>
          </td>
          <td className="relative py-2">
            <span className={getStyles(row.title)}>{row.title}</span>
          </td>
          <td className="relative py-2">
            <span className={getStyles(row.author)}>{row.author}</span>
          </td>
        </>
      ) : (
        ""
      )}

      {title && (
        <td className="relative py-2">
          <Buttons
            onOpen={() => onEdit(row.id)}
            onDelete={() => onDelete(row.id)}
          />
        </td>
      )}

      {showButtons && (
        <td className="relative py-2">
          <EditButtons
            data={{ showButtons: showButtons, buttons: buttons }}
            renewId={renewId}
            returnId={returnId}
            setRows={setRows}
            recordId={row.id}
            func={func}
            userId={userId}
            onClose={onClose}
          />
        </td>
      )}
    </tr>
  );
}

export default Row;
