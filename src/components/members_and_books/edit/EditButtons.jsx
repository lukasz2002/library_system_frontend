import "../../../App.css";
import RenewalModal from "./RenewalModal";
import BookReturnModal from "./BookReturnModal";
import api from "../../../api";

function EditButtons({
  data,
  renewId,
  returnId,
  setRows,
  recordId,
  userId,
  onClose,
}) {
  if (!data.showButtons) {
    return;
  }

  const formatDate = (dateString) => {
    const formattedDate = dateString
      ? new Date(dateString).toISOString().split("T")[0]
      : "N/A";
    return formattedDate;
  };

  const updateStatus = (id, newStatus) => {
    setRows((prev) =>
      prev.map((item) =>
        item.rows.id === id
          ? {
              ...item,
              showButtons: false,
              rows: {
                ...item.rows,
                status: newStatus,
              },
            }
          : item
      )
    );
  };

  const updateReservations = (item) => {
    const newRow = {
      rows: {
        id: item.id,
        status: item.status,
        reservedAt: formatDate(item.reservedAt),
        expiryAt: formatDate(item.expiryAt),
        isbn: item.isbn,
      },
      showButtons: ["ACTIVE", "EXPECTANCY"].includes(item.status),
      buttons: [
        { title: "Fulfill", color: "gray", func: "fulfillReservation" },
        { title: "Cancel", color: "red", func: "cancelReservation" },
      ],
    };
    console.log(newRow);

    setRows((prev) => [...prev, newRow]);
  };

  const updateFineStatus = async (id, status) => {
    try {
      const payload = {
        status: status,
      };
      // const res = await axios.patch(
      //   `http://localhost:3000/api/fine/${id}`,
      //   payload,
      //   { withCredentials: true }
      // );
      const res = await api.patch(`/fine/${id}`, payload);
      const newStatus = res.data.status;
      updateStatus(id, newStatus);
      alert(`Fine successfuly marked as ${newStatus}.`);
    } catch (err) {
      if (err.response) {
        if (err.response.status === 401 || err.response.status === 403) {
          return;
        }
        alert(err.response.data.message || `Failed to renew loan.`);
      } else {
        alert("Server not responding");
      }
    }
  };

  const cancelReservation = async (id) => {
    try {
      // const res = await axios.patch(
      //   `http://localhost:3000/api/reservation/${id}/cancel`,
      //   {},
      //   { withCredentials: true }
      // );
      const res = await api.patch(`/reservation/${id}/cancel`);
      const newStatus = res.data.status;
      updateStatus(id, newStatus);
      alert(`Reservation successfuly marked as ${newStatus}.`);
    } catch (err) {
      if (err.response) {
        if (err.response.status === 401 || err.response.status === 403) {
          return;
        }
        alert(err.response.data.message || `Failed to cancel reservation.`);
      } else {
        alert("Server not responding");
      }
    }
  };

  const fulfillReservation = async (id) => {
    // TODO: expiry date is N/A after successful fulfillment
    try {
      // const res = await axios.patch(
      //   `http://localhost:3000/api/reservation/${id}/fulfill`,
      //   {},
      //   { withCredentials: true }
      // );
      const res = await api.patch(`/reservation/${id}/fulfill`);
      const newStatus = res.data.status;
      updateStatus(id, newStatus);
      alert(`Reservation successfuly marked as ${newStatus} and loan created.`);
    } catch (err) {
      if (err.response.status === 401 || err.response.status === 403) {
        return;
      }
      if (err.response) {
        alert(err.response.data.message || `Failed to fulfill reservation.`);
      } else {
        alert("Server not responding");
      }
    }
  };

  const chooseBookForReservation = async (id) => {
    const payload = {
      userId: userId,
      bookId: id,
    };
    try {
      // const res = await axios.post(
      //   "http://localhost:3000/api/reservation/",
      //   payload,
      //   { withCredentials: true }
      // );
      const res = await api.post("/reservation", payload);

      updateReservations(res.data.reservation);
      alert("Successfuly created reservation.");
      onClose();
    } catch (err) {
      if (err.response.status === 401 || err.response.status === 403) {
        return;
      }
      if (err.response) {
        alert(err.response.data.message || `Failed to create reservation.`);
      } else {
        alert("Server not responding");
      }
    }
  };

  const buttonsHTML = data.buttons.map((button) => {
    const style = button.color === "gray" ? "bg-gray-200" : "bg-red-200";
    const handleClick =
      button.type === "renew"
        ? () => button.onRenew(recordId)
        : button.type === "return"
        ? () => button.onReturn(recordId)
        : button.func === "updateFineStatusPaid"
        ? () => updateFineStatus(recordId, "PAID")
        : button.func === "updateFineStatusWaived"
        ? () => updateFineStatus(recordId, "WAIVED")
        : button.func === "cancelReservation"
        ? () => cancelReservation(recordId)
        : button.func === "fulfillReservation"
        ? () => fulfillReservation(recordId)
        : button.func === "chooseBookForReservation"
        ? () => chooseBookForReservation(recordId)
        : undefined;

    return (
      <span key={button.title}>
        {button.type === "renew" && renewId === recordId && (
          <RenewalModal
            onCancel={() => button.onRenew(null)}
            setRows={setRows}
            recordId={recordId}
          />
        )}
        {button.type === "return" && returnId === recordId && (
          <BookReturnModal
            onCancel={button.onReturn}
            setRows={setRows}
            recordId={recordId}
          />
        )}
        <button
          className={`px-4 py-1 rounded-lg text-white ${style}`}
          onClick={handleClick}
        >
          {button.title}
        </button>
      </span>
    );
  });

  return <div className="flex gap-2">{buttonsHTML}</div>;
}

export default EditButtons;
