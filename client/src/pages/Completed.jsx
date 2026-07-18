import { Link } from "react-router-dom";

function Completed() {
  const interns = [
    {
      id: 1,
      name: "Rahul Sharma",
      mentor: "Dr. Sharma",
      project: "AI Chatbot",
      completedOn: "15 Jul 2026",
    },
    {
      id: 2,
      name: "Priya Singh",
      mentor: "Dr. Gupta",
      project: "Cyber Security",
      completedOn: "18 Jul 2026",
    },
  ];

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
            <th>Mentor</th>
            <th>Project</th>
            <th>Completed On</th>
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
              <td>{intern.mentor}</td>
              <td>{intern.project}</td>
              <td>{intern.completedOn}</td>

              <td>

                <button className="bg-blue-700 text-white px-4 py-2 rounded">
                  View
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Completed;