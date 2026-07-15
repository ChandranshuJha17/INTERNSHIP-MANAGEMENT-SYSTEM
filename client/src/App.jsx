import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import HRDashboard from "./pages/HRDashboard";
import MentorDashboard from "./pages/MentorDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/hr" element={<HRDashboard />} />
        <Route path="/mentor" element={<MentorDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
 