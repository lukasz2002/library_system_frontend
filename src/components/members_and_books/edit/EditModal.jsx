import { useState } from "react";
import "../../../App.css";
import api from "../../../api";
import xIcon from "../../../assets/x-icon.svg";
import EditForm from "./EditForm";
import EditTable from "./EditTable";
import AddLoan from "../add/AddLoan";
import AddReservation from "../add/AddReservation";

function EditModal({ onClose, id, title, onUpdated }) {
  const [activeNav, setActiveNav] = useState("1");
  const [renewId, setRenewId] = useState(null);
  const [returnId, setReturnId] = useState(null);
  const [openMain, setOpenMain] = useState(false);
  const [rows, setRows] = useState([]);
  const [columns, setColumns] = useState([]);

  const formatDate = (dateString) => {
    const formattedDate = dateString
      ? new Date(dateString).toISOString().split("T")[0]
      : "N/A";
    return formattedDate;
  };

  const getRows = async (endpoint) => {
    try {
      if (endpoint === "Loans") {
        endpoint = "loan";
      } else if (endpoint === "Reservations") {
        endpoint = "reservation";
      } else if (endpoint === "Fines") {
        endpoint = "fine";
      } else {
        return;
      }

      // const res = await axios.get(
      //   `http://localhost:3000/api/${endpoint}/${id}`,
      //   {
      //     withCredentials: true,
      //   }
      // );

      const res = await api.get(`${endpoint}/${id}`);

      const updatedRows = res.data.map((row) => {
        if (endpoint === "loan") {
          return {
            rows: {
              id: row.id,
              isbn: row.isbn,
              borrowedAt: formatDate(row.borrowedAt),
              dueAt: formatDate(row.dueAt),
              returnedAt: formatDate(row.returnedAt),
              userId: row.userId,
            },
            showButtons: row.returnedAt === null,
            buttons: [
              {
                title: "Renew",
                color: "gray",
                onRenew: setRenewId,
                type: "renew",
              },
              {
                title: "Return",
                color: "red",
                type: "return",
                onReturn: setReturnId,
              },
            ],
          };
        }
        if (endpoint === "reservation") {
          return {
            rows: {
              id: row.id,
              status: row.status,
              reservedAt: formatDate(row.reservedAt),
              expiryAt: formatDate(row.expiryAt),
              isbn: row.isbn,
            },
            showButtons: ["ACTIVE", "EXPECTANCY"].includes(row.status),
            buttons: [
              { title: "Fulfill", color: "gray", func: "fulfillReservation" },
              { title: "Cancel", color: "red", func: "cancelReservation" },
            ],
          };
        }
        // fine
        return {
          rows: {
            id: row.id,
            isbn: row.book,
            status: row.status === "OPEN" ? "NOT PAID" : row.status,
            reason: row.reason,
            amount: row.amount,
            currency: row.currency,
            startedAt: formatDate(row.startedAt),
          },
          showButtons: row.status === "OPEN",
          buttons: [
            { title: "PAID", color: "gray", func: "updateFineStatusPaid" },
            { title: "WAIVED", color: "gray", func: "updateFineStatusWaived" },
          ],
        };
      });
      setRows(updatedRows);

      if (endpoint === "loan") {
        setColumns(["ISBN", "Start Date", "Due Date", "Return Date", "Action"]);
      } else if (endpoint === "reservation") {
        setColumns([
          "ISBN",
          "Reservation Date",
          "Status",
          "Expiry Date",
          "Action",
        ]);
      } else if (endpoint === "fine") {
        setColumns(["ISBN", "Reason", "Amount", "Status", "Action"]);
      }
    } catch (err) {
      if (err.response.status === 401 || err.response.status === 403) {
        return;
      }
      if (err.response) {
        alert(err.response.data.message || `Failed to get ${endpoint}s.`);
      } else {
        alert("Server not responding");
      }
    }
  };

  const content =
    title === "Member" ? (
      <>
        {activeNav === "1" && (
          <EditForm id={id} title={title} onUpdated={onUpdated} />
        )}
        {activeNav === "2" && (
          <EditTable
            button="Lend a book"
            rows={rows}
            setRows={setRows}
            columns={columns}
            endpoint="loan"
            mainOpen={openMain}
            onTrigger={() => setOpenMain(!openMain)}
            renewId={renewId}
            returnId={returnId}
            child={
              <AddLoan
                onClose={() => setOpenMain(false)}
                setRows={setRows}
                userId={id}
                onRenew={setRenewId}
                onReturn={setReturnId}
              />
            }
          />
        )}
        {activeNav === "3" && (
          <EditTable
            button="Reserve a book"
            rows={rows}
            setRows={setRows}
            columns={columns}
            endpoint="reservation"
            mainOpen={openMain}
            onTrigger={() => setOpenMain(!openMain)}
            child={
              <AddReservation
                onClose={() => setOpenMain(false)}
                userId={id}
                setRows={setRows}
              />
            }
          />
        )}
        {activeNav === "4" && (
          <EditTable
            button=""
            rows={rows}
            setRows={setRows}
            columns={columns}
            endpoint="fine"
          />
        )}
      </>
    ) : (
      <>
        {activeNav === "1" && (
          <EditForm id={id} title={title} onUpdated={onUpdated} />
        )}
      </>
    );

  // Nav
  const navTitles =
    title === "Member"
      ? {
          1: "Basic Info",
          2: "Loans",
          3: "Reservations",
          4: "Fines",
        }
      : { 1: "Basic Info" };

  const navButtonsHTML = Object.entries(navTitles).map(([key, value]) => {
    const styles =
      activeNav === key ? "bg-green-200 text-white" : "bg-white text-black/40";
    return (
      <button
        key={key}
        className={`${styles} px-3 py-1 rounded-sm`}
        onClick={() => {
          setActiveNav(key);
          getRows(value);
        }}
      >
        {value}
      </button>
    );
  });

  return (
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-center px-6 py-4 border-b border-black/10">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {navButtonsHTML}
        </div>
        <div>
          <button onClick={onClose}>
            <img src={xIcon} alt="Close icon" />
          </button>
        </div>
      </div>
      <div className="overflow-y-auto h-full py-2 md:py-8 px-2 md:px-8">
        {content}
      </div>
    </div>
  );
}

export default EditModal;
