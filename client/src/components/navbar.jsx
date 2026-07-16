function Navbar() {
  return (
    <div className="flex justify-between items-center bg-white shadow-md px-8 py-5">

      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          HR Dashboard
        </h1>

        <p className="text-gray-500">
          DRDO - Solid State Physics Laboratory (SSPL), Delhi
        </p>
      </div>

      <div className="flex items-center gap-6">

        <button className="text-2xl hover:scale-110 transition">
          🔔
        </button>

        <div className="flex items-center gap-3">

          <div className="w-12 h-12 rounded-full bg-blue-800 text-white flex items-center justify-center font-bold">
            HR
          </div>

          <div className="text-right">

            <h3 className="font-semibold text-gray-800">
              HR Administrator
            </h3>

            <p className="text-sm text-gray-500">
              DRDO - SSPL, Delhi
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Navbar;