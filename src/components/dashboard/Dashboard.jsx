import "../../App.css";
import BooksShowcaseTile from "./book_showcase/BooksShowcaseTile.jsx";
import InfoTile from "./info_tile/InfoTile.jsx";
import TableTile from "./table_tile/TableTile.jsx";
import BarChartTile from "./bar_chart_tile/BarChartTile.jsx";

function Dashboard() {
  // static info only for testing pusposes
  const infoTiles = [
    {
      title: "Borrowed Books",
      quantity: "2405",
      statistics: "+23%",
      isCurrency: false,
    },
    {
      title: "Returned Books",
      quantity: "748",
      statistics: "-16%",
      isCurrency: false,
    },
    {
      title: "Overdue Books",
      quantity: "54",
      statistics: "+11%",
      isCurrency: false,
    },
    {
      title: "Missing Books",
      quantity: "7",
      statistics: "+9%",
      isCurrency: false,
    },
    {
      title: "Total Books",
      quantity: "24567",
      statistics: "+14%",
      isCurrency: false,
    },
    {
      title: "Visitors",
      quantity: "899",
      statistics: "+17%",
      isCurrency: false,
    },
    {
      title: "New Members",
      quantity: "53",
      statistics: "-21%",
      isCurrency: false,
    },
    {
      title: "Pending Fees",
      quantity: "659",
      statistics: "+64%",
      isCurrency: true,
    },
  ];

  const infoTilesHTML = infoTiles.map((tile) => (
    <InfoTile
      key={tile.title}
      title={tile.title}
      quantity={tile.quantity}
      statistics={tile.statistics}
      isCurrency={tile.isCurrency}
    />
  ));

  const booksShowcase = {
    topBooks: {
      buttonTitle: "Top Books",
      books: [
        { title: "Don Kichot", author: "Cristofer Bator", isAvailable: true },
        {
          title: "Duma i Uprzedzenie",
          author: "Kianna Geidt",
          isAvailable: true,
        },
        {
          title: "Wyspa Skarbów",
          author: "Robert Louis Stevenson",
          isAvailable: false,
        },
      ],
    },
    newArriavals: {
      buttonTitle: "New Arriavals",
      books: [
        {
          title: "Wiedźmin. Rozdroże kruków",
          author: "Sapkowski grubas",
          isAvailable: true,
        },
        {
          title: "Duma i Uprzedzenie",
          author: "Kianna Geidt",
          isAvailable: true,
        },
        {
          title: "Wyspa Skarbów",
          author: "Robert Louis Stevenson",
          isAvailable: false,
        },
      ],
    },
  };

  const overdueHistory = {
    title: "Overdue's History",
    thead: ["Member ID", "Title", "ISBN", "Due Date", "Fine"],
    tbody: [
      ["#235436", "Duma i Uprzedzenie", "12345678912", "16.12.2025", "12 PLN"],
      ["#235436", "Duma i Uprzedzenie", "12345678912", "16.12.2025", "12 PLN"],
      ["#235436", "Duma i Uprzedzenie", "12345678912", "16.12.2025", "12 PLN"],
      ["#235436", "Duma i Uprzedzenie", "12345678912", "16.12.2025", "12 PLN"],
      ["#235436", "Duma i Uprzedzenie", "12345678912", "16.12.2025", "12 PLN"],
    ],
  };

  const recentCheckouts = {
    title: "Recent Check-outs",
    thead: [
      "ID",
      "ISBN",
      "Title",
      "Author",
      "Member",
      "Issued Date",
      "Return Date",
    ],
    tbody: [
      [
        "#235436",
        "12345678912",
        "Harry Potter",
        "J.K.Rowling",
        "Jan Kowalski",
        "01.12.2025",
        "11.12.2025",
      ],
      [
        "#235436",
        "12345678912",
        "Harry Potter",
        "J.K.Rowling",
        "Jan Kowalski",
        "01.12.2025",
        "11.12.2025",
      ],
      [
        "#235436",
        "12345678912",
        "Harry Potter",
        "J.K.Rowling",
        "Jan Kowalski",
        "01.12.2025",
        "11.12.2025",
      ],
      [
        "#235436",
        "12345678912",
        "Harry Potter",
        "J.K.Rowling",
        "Jan Kowalski",
        "01.12.2025",
        "11.12.2025",
      ],
      [
        "#235436",
        "12345678912",
        "Harry Potter",
        "J.K.Rowling",
        "Jan Kowalski",
        "01.12.2025",
        "11.12.2025",
      ],
    ],
  };

  const barChartData = [
    { day: "Mon", borrowed: 18, returned: 12 },
    { day: "Tue", borrowed: 22, returned: 15 },
    { day: "Wed", borrowed: 30, returned: 20 },
    { day: "Thu", borrowed: 25, returned: 18 },
    { day: "Fri", borrowed: 20, returned: 19 },
    { day: "Sat", borrowed: 12, returned: 10 },
    { day: "Sun", borrowed: 9, returned: 7 },
  ];

  return (
    <div className="min-h-[700px] overflow-auto p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 auto-rows-[150px]">
        {/* ---------------- ROW 1/2 -------------- */}
        {infoTilesHTML}

        {/* ---------------- ROW 3 ---------------- */}
        <BarChartTile data={barChartData} />

        <TableTile
          tableInfo={overdueHistory}
          colStyles={"col-span-1 sm:col-span-2"}
        />
        {/* ---------------- ROW 4 ---------------- */}
        <TableTile
          tableInfo={recentCheckouts}
          colStyles="col-span-1 sm:col-span-2 xl:col-span-3"
        />

        <BooksShowcaseTile info={booksShowcase} />
      </div>
    </div>
  );
}

export default Dashboard;

// TODO: tooltip for table cells
