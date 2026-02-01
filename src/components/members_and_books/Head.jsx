import { useState } from "react";
import "../../App.css";
import SearchBar from "./SearchBar";
import CustomModal from "./CustomModal";
import AddModal from "./add/AddModal";

function Head({ data, rows, setRows }) {
  const [openAdd, setOpenAdd] = useState(false);

  return (
    <div className="flex flex-col sm:flex-row justify-between gap-2 mx-2 md:mx-8 my-2 md:my-8 font-medium">
      <div className="w-auto flex flex-col justify-between gap-2 md:gap-4">
        <h3 className="font-medium text-2xl">{`${data.title}s`}</h3>
        <p className="text-black/40">{data.dsc}</p>
      </div>
      <div className="flex items-end">
        <div className="flex gap-4 items-center">
          <SearchBar name={data.title} />
          <button
            className="flex items-center gap-2 bg-green-200 text-white px-4 sm:px-6 py-2 sm:py-4 rounded-4xl text-nowrap"
            onClick={() => setOpenAdd(true)}
          >
            <img src={data.svg} className="w-4 h-4" alt="Member icon" />
            {`Add ${data.title}`}
          </button>
          <CustomModal open={openAdd} onClose={() => setOpenAdd(false)}>
            <AddModal
              onClose={() => setOpenAdd(false)}
              title={data.title}
              rows={rows}
              setRows={setRows}
            />
          </CustomModal>
        </div>
      </div>
    </div>
  );
}

export default Head;
