import { Link } from "react-router-dom";
function AddIntern() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold text-gray-800 mb-8">
        Add New Intern
      </h1>
<div className="mb-6">
  <Link
    to="/hr"
    className="bg-blue-900 text-white px-5 py-2 rounded-lg hover:bg-blue-800 transition"
  >
    ← Back to Dashboard
  </Link>
</div>
      <div className="bg-white rounded-xl shadow-lg p-8">

        <form className="grid grid-cols-2 gap-6">

          {/* Full Name */}
          <div>
            <label className="block font-semibold mb-2">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter full name"
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-600 outline-none"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block font-semibold mb-2">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter email"
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-600 outline-none"
            />
          </div>

          {/* Mobile */}
          <div>
            <label className="block font-semibold mb-2">
              Mobile Number
            </label>

            <input
              type="text"
              placeholder="Enter mobile number"
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-600 outline-none"
            />
          </div>

          {/* College */}
          <div>
            <label className="block font-semibold mb-2">
              College
            </label>

            <input
              type="text"
              placeholder="College name"
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-600 outline-none"
            />
          </div>

          {/* University */}
          <div>
            <label className="block font-semibold mb-2">
              University
            </label>

            <input
              type="text"
              placeholder="University"
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-600 outline-none"
            />
          </div>

          {/* Department */}
          <div>
            <label className="block font-semibold mb-2">
              Department
            </label>

            <input
              type="text"
              placeholder="Department"
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-600 outline-none"
            />
          </div>

          {/* Mentor */}
          <div>
            <label className="block font-semibold mb-2">
              Mentor
            </label>

            <input
              type="text"
              placeholder="Mentor Name"
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-600 outline-none"
            />
          </div>

          {/* Internship Domain */}
          <div>
            <label className="block font-semibold mb-2">
              Internship Domain
            </label>

            <input
              type="text"
              placeholder="AI / ML / Cyber Security"
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-600 outline-none"
            />
          </div>

          {/* Start Date */}
          <div>
            <label className="block font-semibold mb-2">
              Start Date
            </label>

            <input
              type="date"
              className="w-full border rounded-lg px-4 py-3"
            />
          </div>

          {/* End Date */}
          <div>
            <label className="block font-semibold mb-2">
              End Date
            </label>

            <input
              type="date"
              className="w-full border rounded-lg px-4 py-3"
            />
          </div>

          {/* Duration */}
          <div>
            <label className="block font-semibold mb-2">
              Duration
            </label>

            <select className="w-full border rounded-lg px-4 py-3">
              <option>1 Month</option>
              <option>2 Months</option>
              <option>3 Months</option>
              <option>6 Months</option>
            </select>
          </div>

          {/* Status */}
          <div>
            <label className="block font-semibold mb-2">
              Status
            </label>

            <select className="w-full border rounded-lg px-4 py-3">
              <option>Pending</option>
              <option>Accepted</option>
              <option>Rejected</option>
              <option>Completed</option>
            </select>
          </div>

          {/* Offer Letter */}
          <div>
            <label className="block font-semibold mb-2">
              Offer Letter (PDF)
            </label>

            <input
              type="file"
              className="w-full border rounded-lg px-4 py-2"
            />
          </div>

          {/* Photo */}
          <div>
            <label className="block font-semibold mb-2">
              Passport Size Photo
            </label>

            <input
              type="file"
              className="w-full border rounded-lg px-4 py-2"
            />
          </div>

          {/* Buttons */}
          <div className="col-span-2 flex gap-4 mt-4">

            <button
              type="submit"
              className="bg-blue-900 hover:bg-blue-800 text-white px-8 py-3 rounded-lg font-semibold"
            >
              Save Intern
            </button>

            <button
              type="reset"
              className="bg-gray-500 hover:bg-gray-600 text-white px-8 py-3 rounded-lg font-semibold"
            >
              Reset
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default AddIntern;