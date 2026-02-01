import "../../../App.css";

function TableTile({ tableInfo, colStyles }) {
  const minWidth = `${tableInfo.thead.length * 130}`;
  const theadHTML = tableInfo.thead.map((colName) => (
    <th key={colName} className="py-1 text-left">
      {colName}
    </th>
  ));

  const hbodyHTML = tableInfo.tbody.map((row, i) => (
    <tr key={i}>
      {row.map((cell) => (
        <td key={cell} className="py-2">
          {cell}
        </td>
      ))}
    </tr>
  ));

  return (
    <div
      className={`${colStyles} row-span-2 bg-white border border-black/10 rounded-sm`}
    >
      <div className="h-full flex flex-col justify-between font-medium">
        <div className="ml-4 mt-4 mb-2">
          <p>{tableInfo.title}</p>
        </div>
        <div className="overflow-x-auto mb-6">
          <table
            className={`w-full table-fixed text-xs mx-4`}
            style={{ minWidth: `${minWidth}px` }}
          >
            <thead className="border-b border-black/10">
              <tr>{theadHTML}</tr>
            </thead>

            <tbody className="text-black/40">
              <tr className="h-4"></tr>
              {hbodyHTML}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default TableTile;
