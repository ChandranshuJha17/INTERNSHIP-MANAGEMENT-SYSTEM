import { Link } from "react-router-dom";

function MentorDashboard() {
  const interns = [
    {
      id: 1,
      name: "Rahul Sharma",
      domain: "Artificial Intelligence",
      college: "IIT Delhi",
      status: "Pending",
    },
    {
      id: 2,
      name: "Priya Singh",
      domain: "Cyber Security",
      college: "NSUT",
      status: "Pending",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="flex justify-between items-center mb-8">

        <h1 className="text-3xl font-bold">
          Mentor Dashboard
        </h1>

        <Link
          to="/"
          className="bg-blue-900 text-white px-5 py-2 rounded-lg"
        >
          Logout
        </Link>

      </div>

      <table className="w-full bg-white shadow rounded-lg">

        <thead className="bg-blue-900 text-white">

          <tr>

            <th className="p-3">ID</th>
            <th>Name</th>
            <th>College</th>
            <th>Domain</th>
            <th>Status</th>
            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {interns.map((intern) => (

            <tr
              key={intern.id}
              className="border-b text-center"
            >

              <td className="p-3">{intern.id}</td>

              <td>{intern.name}</td>

              <td>{intern.college}</td>

              <td>{intern.domain}</td>

              <td>{intern.status}</td>

              <td>

                <button className="bg-green-600 text-white px-4 py-2 rounded mr-2">
                  Accept
                </button>

                <button className="bg-red-600 text-white px-4 py-2 rounded mr-2">
                  Reject
                </button>

                <button className="bg-blue-700 text-white px-4 py-2 rounded">
                  Assign Project
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default MentorDashboard;
