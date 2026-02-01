import "../../App.css";
import { useState } from "react";
import Head from "./Head.jsx";
import Body from "./Body.jsx";

function MembersAndBooks({ data }) {
  const [rows, setRows] = useState([]);
  return (
    <div className="flex flex-col h-full">
      <Head data={data} rows={rows} setRows={setRows} />
      <Body title={data.title} rows={rows} setRows={setRows} />
    </div>
  );
}

export default MembersAndBooks;
