import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../axios";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please enter Email and Password");
      return;
    }

    try {
      const response = await API.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem(
  "token",
  response.data.data.token
);

localStorage.setItem(
  "token",
  response.data.data.token
);

localStorage.setItem(
  "user",
  JSON.stringify(response.data.data.user)
);

if (response.data.data.user.role === "HR") {
  navigate("/hr");
} else {
  navigate("/mentor");
}
    } catch (error) {
      alert(
        error.response?.data?.message || "Login Failed"
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center">

      <div className="bg-white w-[420px] rounded-2xl shadow-2xl p-8">

        <img
          src="/images/drdo-logo.png"
          alt="DRDO Logo"
          className="w-20 h-20 object-contain mb-3 mx-auto"
        />

        <h1 className="text-3xl font-bold text-center text-blue-700">
          DRDO
        </h1>

        <p className="text-center text-gray-500 mt-2">
          Internship Management System
        </p>

        <div className="mt-8">
          <label className="font-semibold">
            Email
          </label>

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full mt-2 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          onClick={handleLogin}
          className="w-full mt-8 bg-blue-700 text-white py-3 rounded-lg hover:bg-blue-800 transition"
        >
          Login
        </button>

      </div>

    </div>
  );
}

export default Login;