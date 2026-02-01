import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import "../../../App.css";

function BarChartTile({ data }) {
  return (
    <div className="col-span-1 sm:col-span-2 row-span-2 bg-white border border-black/10 rounded-sm">
      <div className="flex flex-col h-full">
        <div className="ml-4 my-4 flex justify-between font-medium">
          <p>Recent Check-outs</p>
          <div className="flex items-center text-xs sm:text-base text-black/40">
            {/* <div className="rounded-[100%] bg-(--color-green-200) w-2 h-2 sm:w-3 sm:h-3"></div> */}
            <div className="rounded-[100%] bg-green-200 w-2 h-2 sm:w-3 sm:h-3"></div>
            <p className="mr-4 ml-1">Borrowed</p>
            <div className="rounded-[100%] bg-red-200 w-2 h-2 sm:w-3 sm:h-3"></div>
            <p className="mr-4 ml-1">Returned</p>
          </div>
        </div>
        <div className="flex-1 overflow-x-auto">
          <ResponsiveContainer width="100%" height="100%" minWidth="700px">
            <BarChart data={data} barGap={6}>
              <CartesianGrid vertical={false} />

              <XAxis dataKey="day" tickLine={false} axisLine={false} />

              <YAxis tickLine={false} axisLine={false} />

              <Tooltip />

              <Bar
                dataKey="borrowed"
                fill="var(--color-green-200)"
                radius={[4, 4, 0, 0]}
              />

              <Bar
                dataKey="returned"
                fill="var(--color-red-200)"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default BarChartTile;
