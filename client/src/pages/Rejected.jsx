import { useState } from "react";
import { Link } from "react-router-dom";

function Rejected({ interns, setInterns }) {
  const [showModal, setShowModal] = useState(false);
  const [selectedIntern, setSelectedIntern] = useState(null);
  const [mentor, setMentor] = useState("");

  const rejectedInterns = interns.filter(
    (intern) => intern.status === "Rejected"
  );

  const handleReassign = () => {
    if (!mentor) {
      alert("Please select a mentor");
      return;
    }

    const updated = interns.map((intern) =>
      intern.id === selectedIntern.id
        ? {
            ...intern,
            status: "Pending",
            mentor: mentor,
            reason: "",
            remarks: "",
          }
        : intern
    );

    setInterns(updated);

    alert("Intern moved back to Pending.");

    setShowModal(false);
    setMentor("");
  };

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

      <table className="w-full bg-white rounded-lg shadow">

        <thead className="bg-blue-900 text-white">
          <tr>
            <th className="p-4">ID</th>
            <th>Name</th>
            <th>College</th>
            <th>Domain</th>
            <th>Reason</th>
            <th>Remarks</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {rejectedInterns.map((intern) => (

            <tr
              key={intern.id}
              className="border-b text-center"
            >

              <td className="p-4">{intern.id}</td>

              <td>{intern.name}</td>

              <td>{intern.college}</td>

              <td>{intern.domain}</td>

              <td>{intern.reason}</td>

              <td>{intern.remarks}</td>

              <td>

                <button
                  onClick={() => {
                    setSelectedIntern(intern);
                    setShowModal(true);
                  }}
                  className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded"
                >
                  Reassign
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

      {showModal && (

        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">

          <div className="bg-white rounded-xl w-[450px] p-6">

            <h2 className="text-2xl font-bold mb-5">
              Reassign Mentor
            </h2>

            <p className="mb-4">
              <b>Intern:</b> {selectedIntern.name}
            </p>

            <label>Select Mentor</label>

            <select
              value={mentor}
              onChange={(e) => setMentor(e.target.value)}
              className="w-full border rounded-lg p-3 mt-2"
            >
              <option value="">Choose Mentor</option>
              <option>Dr. Sharma</option>
              <option>Dr. Gupta</option>
              <option>Dr. Singh</option>
            </select>

            <div className="flex justify-end gap-3 mt-6">

              <button
                onClick={() => {
                  setShowModal(false);
                  setMentor("");
                }}
                className="bg-gray-500 text-white px-4 py-2 rounded"
              >
                Cancel
              </button>

              <button
                onClick={handleReassign}
                className="bg-green-700 text-white px-4 py-2 rounded"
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