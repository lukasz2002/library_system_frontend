import "../../../App.css";
import CustomModal from "../CustomModal";
import Row from "../Row";

function EditTable({
  button,
  rows,
  setRows,
  columns,
  endpoint,
  mainOpen,
  onTrigger,
  child,
  renewId,
  returnId,
  func,
}) {
  const columnLength = columns.length;
  const theadHTML = columns.map((colName) => (
    <th key={colName} className="py-1 text-left">
      {colName}
    </th>
  ));

  const tbodyHTML = rows.map((row, i) => {
    return (
      <Row
        key={i}
        row={row.rows}
        setRows={setRows}
        endpoint={endpoint}
        showButtons={row.showButtons}
        buttons={row.buttons}
        renewId={renewId}
        returnId={returnId}
        func={func}
      />
    );
  });

  return (
    <div className="flex flex-col h-full gap-4">
      <div className="flex justify-between">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <p className="text-black/40 text-nowrap">Sort by</p>
            <select className="border border-black/40 rounded-lg px-2 py-1 font-medium">
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <p className="text-black/40 text-nowrap">Filter by</p>
            <select className="border border-black/40 rounded-lg px-2 py-1 font-medium">
              <option value="current">Current</option>
              <option value="old">Old</option>
            </select>
          </div>
        </div>
        <div className="flex items-center">
          {button !== "" ? (
            <button
              onClick={onTrigger}
              className="px-4 py-2 bg-gray-200 text-white rounded-lg"
            >
              {button}
            </button>
          ) : (
            ""
          )}
        </div>
      </div>
      <div className="flex-1 min-h-0 border border-black/10 rounded-sm overflow-auto">
        <table
          className={`w-full table-fixed mt-4 mx-2`}
          style={{ minWidth: `${columnLength * 200}px` }}
        >
          <thead className="border-b border-black/10">
            <tr>{theadHTML}</tr>
          </thead>
          <tbody className="text-black/40 font-medium">
            <tr className="h-4"></tr>
            {tbodyHTML}
          </tbody>
        </table>
      </div>
      {mainOpen && (
        <CustomModal open={mainOpen} onClose={onTrigger}>
          {child}
        </CustomModal>
      )}
    </div>
  );
}

export default EditTable;
