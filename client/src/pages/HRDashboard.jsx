import {
  FaHome,
  FaUserPlus,
  FaUserTie,
  FaSpinner,
  FaCheckCircle,
  FaCertificate,
  FaTimesCircle,
  FaUsers,
  FaClipboardList,
} from "react-icons/fa";

function HRDashboard() {
  return (
    <div className="flex min-h-screen">

      {/* Sidebar */}
      <aside className="w-72 bg-blue-900 text-white shadow-xl">

        {/* Logo */}
        <div className="flex flex-col items-center py-6 border-b border-blue-700">

          <img
            src="/images/drdo-logo.png"
            alt="DRDO Logo"
            className="w-20 h-20 object-contain mb-3"
          />

          <h1 className="text-3xl font-bold">DRDO</h1>

          <p className="text-blue-200">
            HR Portal
          </p>

        </div>

        {/* Menu */}
        <nav className="mt-4">

          <ul>

            <li className="flex items-center gap-3 px-6 py-4 bg-blue-700 hover:bg-blue-800 cursor-pointer transition">
              <FaHome />
              Dashboard
            </li>

            <li className="flex items-center gap-3 px-6 py-4 hover:bg-blue-800 cursor-pointer transition">
              <FaUserPlus />
              Add Intern
            </li>

            <li className="flex items-center gap-3 px-6 py-4 hover:bg-blue-800 cursor-pointer transition">
              <FaUserTie />
              Assign Mentor
            </li>

            <li className="flex items-center gap-3 px-6 py-4 hover:bg-blue-800 cursor-pointer transition">
              <FaSpinner />
              Ongoing
            </li>

            <li className="flex items-center gap-3 px-6 py-4 hover:bg-blue-800 cursor-pointer transition">
              <FaCheckCircle />
              Completed
            </li>

            <li className="flex items-center gap-3 px-6 py-4 hover:bg-blue-800 cursor-pointer transition">
              <FaCertificate />
              Certificates
            </li>

            <li className="flex items-center gap-3 px-6 py-4 hover:bg-blue-800 cursor-pointer transition">
              <FaTimesCircle />
              Rejected
            </li>

          </ul>

        </nav>

      </aside>

      {/* Main */}
      <main className="flex-1 bg-gray-100">

        {/* Navbar */}
        <div className="bg-white shadow-md flex justify-between items-center px-8 py-5">

          <div>

            <h1 className="text-3xl font-bold text-gray-800">
              HR Dashboard
            </h1>

            <p className="text-gray-500">
              DRDO - Solid State Physics Laboratory (SSPL), Delhi
            </p>

          </div>

          <div className="flex items-center gap-6">

            <span className="text-2xl cursor-pointer">
              
            </span>

            <div className="flex items-center gap-3">

              <div className="w-12 h-12 rounded-full bg-blue-800 text-white flex items-center justify-center font-bold">
                HR
              </div>

              <div>

                <h3 className="font-semibold">
                  HR Administrator
                </h3>

                <p className="text-sm text-gray-500">
                  SSPL, Delhi
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* Welcome Card */}

        <div className="m-8 bg-gradient-to-r from-blue-900 to-blue-700 rounded-xl p-8 text-white shadow-lg">

          <h2 className="text-3xl font-bold">
            Welcome to DRDO Internship Management System 
          </h2>

          <p className="mt-3 text-blue-100">
            Manage internship applications, mentors and certificates from one place.
          </p>

        </div>

        {/* Dashboard Cards */}

        <div className="grid grid-cols-4 gap-6 px-8">

          <div className="bg-white rounded-xl shadow-lg p-6">
            <FaClipboardList className="text-3xl text-blue-700 mb-4" />
            <h3 className="text-gray-500">Total Applications</h3>
            <h1 className="text-4xl font-bold mt-2">0</h1>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <FaCheckCircle className="text-3xl text-green-600 mb-4" />
            <h3 className="text-gray-500">Accepted</h3>
            <h1 className="text-4xl font-bold mt-2">0</h1>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <FaTimesCircle className="text-3xl text-red-600 mb-4" />
            <h3 className="text-gray-500">Rejected</h3>
            <h1 className="text-4xl font-bold mt-2">0</h1>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <FaUsers className="text-3xl text-yellow-500 mb-4" />
            <h3 className="text-gray-500">Ongoing</h3>
            <h1 className="text-4xl font-bold mt-2">0</h1>
          </div>

        </div>

      </main>

    </div>
  );
}

export default HRDashboard;