import {
  FaHome,
  FaUserPlus,
  FaUserTie,
  FaSpinner,
  FaCheckCircle,
  FaCertificate,
  FaTimesCircle,
} from "react-icons/fa";

function Sidebar() {
  return (
    <aside className="w-72 bg-blue-900 text-white min-h-screen shadow-xl">

      {/* Logo */}
      <div className="flex flex-col items-center py-6 border-b border-blue-700">

        <img
          src="/images/drdo-logo.png"
          alt="DRDO Logo"
          className="w-20 h-20 object-contain mb-3"
        />

        <h1 className="text-3xl font-bold">DRDO</h1>

        <p className="text-blue-200 text-sm">
          HR Portal
        </p>

      </div>

      {/* Menu */}

      <ul className="mt-5">

        <li className="flex items-center gap-3 px-6 py-4 bg-blue-700 cursor-pointer hover:bg-blue-800 transition">
          <FaHome />
          Dashboard
        </li>
        <Link to="/interns">
  <li className="flex items-center gap-3 px-6 py-4 cursor-pointer hover:bg-blue-800 transition">
    <FaTable />
    Intern List
  </li>
</Link>

        <li className="flex items-center gap-3 px-6 py-4 hover:bg-blue-800 cursor-pointer transition">
          <FaUserPlus />
          Add Intern
        </li>

        <li className="flex items-center gap-3 px-6 py-4 hover:bg-blue-800 cursor-pointer transition">
          <FaUserTie />
          Assign Mentor
        </li>
<Link to="/mentor">
  <li className="flex items-center gap-3 px-6 py-4 hover:bg-blue-800 cursor-pointer transition">
    <FaUsers />
    Mentor Dashboard
  </li>
</Link>
      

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

    </aside>
  );
}

export default Sidebar;