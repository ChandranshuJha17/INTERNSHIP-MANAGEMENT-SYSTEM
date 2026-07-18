import { useState } from "react";
import { Link } from "react-router-dom";

function Rejected() {
  const [showModal, setShowModal] = useState(false);
  const [selectedIntern, setSelectedIntern] = useState(null);
  const [mentor, setMentor] = useState("");
  const [reason, setReason] = useState("");
  const [remarks, setRemarks] = useState("");

  const interns = [
    {
      id: 1,
      name: "Rahul Sharma",
    },
    {
      id: 2,
      name: "Priya Singh",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="flex justify-between items-center mb-8">

        <h1 className="text-3xl font-bold">
          Rejected Interns
        </h1>

        <Link
          to="/hr"
          className="bg-blue-900 text-white px-5 py-2 rounded-lg"
        >
          Back
        </Link>

      </div>

      <table className="w-full bg-white rounded-lg shadow-lg">

        <thead className="bg-blue-900 text-white">
          <tr>
            <th className="p-4">ID</th>
            <th>Name</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {interns.map((intern) => (

            <tr
              key={intern.id}
              className="border-b text-center hover:bg-gray-50"
            >

              <td className="p-4">{intern.id}</td>

              <td>{intern.name}</td>

              <td className="text-red-600 font-semibold">
                Rejected
              </td>

              <td>

                <button
                  onClick={() => {
                    setSelectedIntern(intern);
                    setShowModal(true);
                  }}
                  className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded mr-2"
                >
                  Reassign
                </button>

                <button className="bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded">
                  View
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

      {showModal && (

        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">

          <div className="bg-white w-[500px] rounded-xl p-6 shadow-xl">

            <h2 className="text-2xl font-bold mb-5">
              Reassign Mentor
            </h2>

            <p className="mb-4">
              <b>Intern:</b> {selectedIntern?.name}
            </p>

            <label className="font-semibold">
              Select Mentor
            </label>

            <select
              value={mentor}
              onChange={(e) => setMentor(e.target.value)}
              className="w-full border rounded-lg p-3 mt-2 mb-5"
            >
              <option value="">Choose Mentor</option>
              <option>Dr. Sharma</option>
              <option>Dr. Gupta</option>
              <option>Dr. Singh</option>
            </select>

            <label className="font-semibold">
              Rejection Reason
            </label>

            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows="3"
              placeholder="Enter rejection reason..."
              className="w-full border rounded-lg p-3 mt-2 mb-5"
            />

            <label className="font-semibold">
              HR Remarks
            </label>

            <textarea
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              rows="3"
              placeholder="Additional remarks..."
              className="w-full border rounded-lg p-3 mt-2"
            />

            <div className="flex justify-end gap-3 mt-6">

              <button
                onClick={() => {
                  setShowModal(false);
                  setMentor("");
                  setReason("");
                  setRemarks("");
                }}
                className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded"
              >
                Cancel
              </button>

              <button
                onClick={() => {

                  if (!mentor) {
                    alert("Please select a mentor");
                    return;
                  }

                  if (!reason.trim()) {
                    alert("Please enter rejection reason");
                    return;
                  }

                  alert("Mentor Reassigned Successfully");

                  setShowModal(false);
                  setMentor("");
                  setReason("");
                  setRemarks("");

                }}
                className="bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded"
              >
                Reassign
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default Rejected;