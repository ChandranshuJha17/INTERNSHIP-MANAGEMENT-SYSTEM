import { useState } from "react";
import { Link } from "react-router-dom";

function AddIntern({ interns, setInterns }) {
  const [formData, setFormData] = useState({
    name: "",
    college: "",
    domain: "",
    resumeStatus: "Qualified",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      formData.name === "" ||
      formData.college === "" ||
      formData.domain === ""
    ) {
      alert("Please fill all required fields");
      return;
    }

    const newIntern = {
      id: interns.length + 1,
      name: formData.name,
      college: formData.college,
      domain: formData.domain,
      mentor: "",
      status:
        formData.resumeStatus === "Not Qualified"
          ? "Rejected"
          : "Pending",

      reason:
        formData.resumeStatus === "Not Qualified"
          ? "Resume Not Qualified"
          : "",

      remarks:
        formData.resumeStatus === "Not Qualified"
          ? "Resume does not meet DRDO internship eligibility."
          : "",

      certificateIssued: false,
    };

    setInterns([...interns, newIntern]);

    alert("Intern Added Successfully");

    setFormData({
      name: "",
      college: "",
      domain: "",
      resumeStatus: "Qualified",
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">
          Add New Intern
        </h1>

        <Link
          to="/hr"
          className="bg-blue-900 text-white px-5 py-2 rounded-lg"
        >
          Back
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-8">

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-2 gap-6"
        >

          <div>
            <label className="block font-semibold mb-2">
              Full Name
            </label>

            <input
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  name: e.target.value,
                })
              }
              className="w-full border rounded-lg px-4 py-3"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">
              College
            </label>

            <input
              type="text"
              value={formData.college}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  college: e.target.value,
                })
              }
              className="w-full border rounded-lg px-4 py-3"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">
              Internship Domain
            </label>

            <input
              type="text"
              value={formData.domain}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  domain: e.target.value,
                })
              }
              className="w-full border rounded-lg px-4 py-3"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">
              Resume Screening
            </label>

            <select
              value={formData.resumeStatus}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  resumeStatus: e.target.value,
                })
              }
              className="w-full border rounded-lg px-4 py-3"
            >
              <option value="Qualified">
                Qualified
              </option>

              <option value="Not Qualified">
                Not Qualified
              </option>
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-2">
              Status
            </label>

            <input
              value={
                formData.resumeStatus === "Not Qualified"
                  ? "Rejected"
                  : "Pending"
              }
              disabled
              className="w-full border rounded-lg px-4 py-3 bg-gray-100"
            />
          </div>

          <div className="col-span-2 flex gap-4 mt-6">

            <button
              type="submit"
              className="bg-blue-900 text-white px-8 py-3 rounded-lg hover:bg-blue-800"
            >
              Save Intern
            </button>

            <button
              type="reset"
              onClick={() =>
                setFormData({
                  name: "",
                  college: "",
                  domain: "",
                  resumeStatus: "Qualified",
                })
              }
              className="bg-gray-500 text-white px-8 py-3 rounded-lg hover:bg-gray-600"
            >
              Reset
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default AddIntern;