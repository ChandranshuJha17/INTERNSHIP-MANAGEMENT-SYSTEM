import { Link } from "react-router-dom";

function Completed({ interns, setInterns }) {

  const completedInterns = interns.filter(
    (intern) => intern.status === "Completed"
  );

  const issueCertificate = (id) => {

    const updatedInterns = interns.map((intern) =>

      intern.id === id
        ? {
            ...intern,
            certificateIssued: true,
            status: "Certified",
          }
        : intern

    );

    setInterns(updatedInterns);

    alert("Certificate Generated Successfully");

  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="flex justify-between items-center mb-8">

        <h1 className="text-3xl font-bold">
          Completed Interns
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
            <th>Domain</th>
            <th>Mentor</th>
            <th>Certificate</th>
            <th>Action</th>
          </tr>

        </thead>

        <tbody>

          {completedInterns.length === 0 ? (

            <tr>

              <td colSpan="6" className="text-center p-8 text-gray-500">
                No Completed Interns
              </td>

            </tr>

          ) : (

            completedInterns.map((intern) => (

              <tr
                key={intern.id}
                className="border-b text-center"
              >

                <td className="p-4">{intern.id}</td>

                <td>{intern.name}</td>

                <td>{intern.domain}</td>

                <td>{intern.mentor}</td>

                <td>
                  {intern.certificateIssued
                    ? "Issued"
                    : "Pending"}
                </td>

                <td>

                  <button
                    onClick={() =>
                      issueCertificate(intern.id)
                    }
                    disabled={intern.certificateIssued}
                    className={`px-4 py-2 rounded text-white ${
                      intern.certificateIssued
                        ? "bg-gray-500 cursor-not-allowed"
                        : "bg-green-700 hover:bg-green-800"
                    }`}
                  >
                    {intern.certificateIssued
                      ? "Issued"
                      : "Generate Certificate"}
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

export default Completed;