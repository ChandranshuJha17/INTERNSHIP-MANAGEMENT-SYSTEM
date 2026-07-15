import { useNavigate } from "react-router-dom";
function Login() {
    const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center">

      <div className="bg-white w-[420px] rounded-2xl shadow-2xl p-8">

        <img
          src="/images/drdo logo.png"
          alt="drdo logo"
          className="w-24 h-24 object-contain mx-auto mb-4"
        />

        <h1 className="text-3xl font-bold text-center text-blue-700">
          DRDO
        </h1>

        <p className="text-center text-gray-500 mt-2">
          Internship Management System
        </p>

        <div className="mt-8">
          <label className="font-semibold">
            Username
          </label>

          <input
            type="text"
            placeholder="Enter Username"
            className="w-full mt-2 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mt-5">
          <label className="font-semibold">
            Password
          </label>

          <input
            type="password"
            placeholder="Enter Password"
            className="w-full mt-2 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
  onClick={() => navigate("/hr")}
  className="w-full mt-8 bg-blue-700 text-white py-3 rounded-lg hover:bg-blue-800 transition"
>
  Login
        </button>

      </div>

    </div>
  );
}

export default Login;