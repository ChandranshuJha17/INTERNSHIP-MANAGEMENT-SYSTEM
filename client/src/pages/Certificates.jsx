import { Link } from "react-router-dom";

function Certificates({ interns }) {

  const certifiedInterns = interns.filter(
    (intern) => intern.certificateIssued
  );

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="flex justify-between items-center mb-8">

        <h1 className="text-3xl font-bold">
          Internship Certificates
        </h1>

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
            <th>College</th>
            <th>Mentor</th>
            <th>Actions</th>
          </tr>

        </thead>

        <tbody>

          {certifiedInterns.length === 0 ? (

            <tr>
              <td colSpan="5" className="p-8 text-center text-gray-500">
                No Certificates Generated Yet
              </td>
            </tr>

          ) : (

            certifiedInterns.map((intern) => (

              <tr
                key={intern.id}
                className="border-b text-center"
              >

                <td className="p-4">{intern.id}</td>

                <td>{intern.name}</td>

                <td>{intern.college}</td>

                <td>{intern.mentor}</td>

                <td>

                  <button
                    onClick={() =>
                      alert(`Viewing Certificate of ${intern.name}`)
                    }
                    className="bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded mr-2"
                  >
                    View
                  </button>

                  <button
                    onClick={() =>
                      alert("Certificate Downloaded")
                    }
                    className="bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded"
                  >
                    Download
                  </button>

                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>
  );
}

export default Certificates;