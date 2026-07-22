import { Link } from "react-router-dom";

function Ongoing({ interns, setInterns }) {

  const ongoingInterns = interns.filter(
    (intern) => intern.status === "Ongoing"
  );

  const completeIntern = (id) => {

    const updatedInterns = interns.map((intern) => {

      if (intern.id === id) {
        return {
          ...intern,
          status: "Completed",
        };
      }

      return intern;

    });

    setInterns(updatedInterns);

    alert("Intern Completed Successfully");

  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="flex justify-between items-center mb-8">

        <h1 className="text-3xl font-bold">
          Ongoing Interns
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
            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {ongoingInterns.length === 0 ? (

            <tr>

              <td
                colSpan="5"
                className="text-center p-8 text-gray-500"
              >
                No Ongoing Interns
              </td>

            </tr>

          ) : (

            ongoingInterns.map((intern) => (

              <tr
                key={intern.id}
                className="border-b text-center"
              >

                <td className="p-4">{intern.id}</td>

                <td>{intern.name}</td>

                <td>{intern.domain}</td>

                <td>{intern.mentor}</td>

                <td>

                  <button
                    onClick={() => completeIntern(intern.id)}
                    className="bg-green-700 text-white px-5 py-2 rounded mr-3"
                  >
                    Complete
                  </button>

                  <button
                    className="bg-blue-700 text-white px-5 py-2 rounded"
                  >
                    View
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

export default Ongoing;