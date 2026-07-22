import { useState } from "react";
import { Link } from "react-router-dom";

function AssignMentor({ interns, setInterns }) {
  const [showModal, setShowModal] = useState(false);
  const [selectedIntern, setSelectedIntern] = useState(null);
  const [mentor, setMentor] = useState("");

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Assign Mentor</h1>

        <Link
          to="/hr"
          className="bg-blue-900 text-white px-5 py-2 rounded-lg"
        >
          Back
        </Link>
      </div>

      <table className="w-full bg-white shadow-lg rounded-lg overflow-hidden">

        <thead className="bg-blue-900 text-white">
          <tr>
            <th className="p-4">ID</th>
            <th>Name</th>
            <th>Domain</th>
            <th>Current Mentor</th>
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

              <td>{intern.domain}</td>

              <td>
                {intern.mentor === "" ? "Not Assigned" : intern.mentor}
              </td>

              <td>{intern.status}</td>

              <td>

                <button
                  onClick={() => {
                    setSelectedIntern(intern);
                    setShowModal(true);
                  }}
                  className="bg-blue-700 hover:bg-blue-800 text-white px-5 py-2 rounded"
                >
                  Assign Mentor
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

      {showModal && (

        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">

          <div className="bg-white w-[420px] rounded-xl p-6 shadow-xl">

            <h2 className="text-2xl font-bold mb-5">
              Assign Mentor
            </h2>

            <p className="mb-2">
              <b>Intern:</b> {selectedIntern?.name}
            </p>

            <p className="mb-5">
              <b>Domain:</b> {selectedIntern?.domain}
            </p>

            <select
              value={mentor}
              onChange={(e) => setMentor(e.target.value)}
              className="w-full border rounded-lg p-3"
            >
              <option value="">Select Mentor</option>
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
                className="bg-gray-500 text-white px-5 py-2 rounded"
              >
                Cancel
              </button>

              <button
                onClick={() => {

                  if (mentor === "") {
                    alert("Please select a mentor");
                    return;
                  }

                  const updatedInterns = interns.map((item) => {

                    if (item.id === selectedIntern.id) {
                      return {
                        ...item,
                        mentor: mentor,
                        status: "Ongoing",
                      };
                    }

                    return item;

                  });

                  setInterns(updatedInterns);

                  alert(
                    `${selectedIntern.name} assigned to ${mentor}`
                  );

                  setShowModal(false);
                  setMentor("");

                }}
                className="bg-green-700 text-white px-5 py-2 rounded"
              >
                Assign
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default AssignMentor;