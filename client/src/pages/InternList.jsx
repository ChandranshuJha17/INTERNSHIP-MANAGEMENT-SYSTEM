import { useState } from "react";

function InternList() {

  const interns = [
    {
      id: 1,
      name: "Rahul Sharma",
      college: "IIT Delhi",
      domain: "AI-DS",
      status: "Pending",
    },
    {
      id: 2,
      name: "Priya Singh",
      college: "NSUT",
      domain: "ECE",
      status: "Accepted",
    },
    {
      id: 3,
      name: "Aman Verma",
      college: "DTU",
      domain: "CHEMICAL",
      status: "Rejected",
    },
  ];

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const filtered = interns.filter((item) => {

    const nameMatch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const statusMatch =
      status === "All" || item.status === status;

    return nameMatch && statusMatch;
  });

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold mb-6">
        Intern List
      </h1>

      <div className="flex gap-4 mb-6">

        <input
          type="text"
          placeholder="Search Intern..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-lg px-4 py-2 w-80"
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border rounded-lg px-4 py-2"
        >
          <option>All</option>
          <option>Pending</option>
          <option>Accepted</option>
          <option>Rejected</option>
        </select>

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

          {filtered.map((intern) => (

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

                <button className="bg-blue-700 text-white px-3 py-1 rounded mr-2">
                  View
                </button>

                <button className="bg-green-700 text-white px-3 py-1 rounded mr-2">
                  Edit
                </button>

                <button className="bg-red-700 text-white px-3 py-1 rounded">
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default InternList;