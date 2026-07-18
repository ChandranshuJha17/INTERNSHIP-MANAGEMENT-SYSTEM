import { useState } from "react";
import { Link } from "react-router-dom";

function Certificates() {
  const [showModal, setShowModal] = useState(false);
  const [selectedIntern, setSelectedIntern] = useState(null);
  const [remarks, setRemarks] = useState("");

  const interns = [
    {
      id: 1,
      name: "Rahul Sharma",
      mentor: "Dr. Sharma",
      project: "AI Chatbot",
    },
    {
      id: 2,
      name: "Priya Singh",
      mentor: "Dr. Gupta",
      project: "Cyber Security",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="flex justify-between items-center mb-8">

        <h1 className="text-3xl font-bold">
          Certificates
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
            <th>Mentor</th>
            <th>Project</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {interns.map((intern) => (

            <tr
              key={intern.id}
              className="border-b text-center"
            >

              <td className="p-4">{intern.id}</td>
              <td>{intern.name}</td>
              <td>{intern.mentor}</td>
              <td>{intern.project}</td>

              <td>

                <button
                  onClick={()=>{
                    setSelectedIntern(intern);
                    setShowModal(true);
                  }}
                  className="bg-green-700 text-white px-4 py-2 rounded"
                >
                  Issue Certificate
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

      {showModal && (

        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">

          <div className="bg-white rounded-xl p-6 w-[450px]">

            <h2 className="text-2xl font-bold mb-4">
              Issue Certificate
            </h2>

            <p><b>Name:</b> {selectedIntern?.name}</p>

            <p><b>Project:</b> {selectedIntern?.project}</p>

            <textarea
              value={remarks}
              onChange={(e)=>setRemarks(e.target.value)}
              placeholder="HR Final Remarks"
              className="w-full border rounded-lg p-3 mt-4"
            />

            <div className="flex justify-end gap-3 mt-6">

              <button
                onClick={()=>setShowModal(false)}
                className="bg-gray-500 text-white px-4 py-2 rounded"
              >
                Cancel
              </button>

              <button
                onClick={()=>{
                  alert("Certificate Issued Successfully");
                  setShowModal(false);
                  setRemarks("");
                }}
                className="bg-blue-800 text-white px-4 py-2 rounded"
              >
                Issue
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default Certificates;