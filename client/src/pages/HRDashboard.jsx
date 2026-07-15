function HRDashboard() {
  return (
    <div className="flex min-h-screen">

      {/* Sidebar */}

      <div className="w-64 bg-blue-900 text-white p-5">

        <h1 className="text-2xl font-bold mb-8">
          DRDO
        </h1>

        <ul className="space-y-5">

          <li className="cursor-pointer hover:text-yellow-300">
            Dashboard
          </li>

          <li className="cursor-pointer hover:text-yellow-300">
            Add Intern
          </li>

          <li className="cursor-pointer hover:text-yellow-300">
            Assign Mentor
          </li>

          <li className="cursor-pointer hover:text-yellow-300">
            Ongoing
          </li>

          <li className="cursor-pointer hover:text-yellow-300">
            Completed
          </li>

          <li className="cursor-pointer hover:text-yellow-300">
            Issue Certificate
          </li>

          <li className="cursor-pointer hover:text-yellow-300">
            Rejected
          </li>

        </ul>

      </div>

      {/* Main */}

      <div className="flex-1 bg-gray-100 p-10">

        <h1 className="text-4xl font-bold">
          HR Dashboard
        </h1>

        <p className="mt-4 text-gray-600">
          Welcome HR Admin
        </p>

      </div>

    </div>
  );
}

export default HRDashboard;