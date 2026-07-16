function AddIntern() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Add New Intern
      </h1>

      <div className="bg-white rounded-xl shadow-lg p-8 max-w-3xl">

        <form className="space-y-5">

          <div>
            <label className="block mb-2 font-semibold">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter Intern Name"
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter Email"
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">
              College
            </label>

            <input
              type="text"
              placeholder="College Name"
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">
              Department
            </label>

            <input
              type="text"
              placeholder="Department"
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">
              Internship Duration
            </label>

            <select className="w-full border rounded-lg px-4 py-3">
              <option>1 Month</option>
              <option>2 Months</option>
              <option>3 Months</option>
              <option>6 Months</option>
            </select>
          </div>

          <button
            className="bg-blue-800 text-white px-6 py-3 rounded-lg hover:bg-blue-900 transition"
          >
            Add Intern
          </button>

        </form>

      </div>

    </div>
  );
}

export default AddIntern;