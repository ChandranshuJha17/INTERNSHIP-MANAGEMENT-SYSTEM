import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import HRDashboard from "./pages/HRDashboard";
import MentorDashboard from "./pages/MentorDashboard";
import AddIntern from "./pages/AddIntern";
import InternList from "./pages/InternList";
import AssignMentor from "./pages/AssignMentor";
import Ongoing from "./pages/Ongoing";
import Completed from "./pages/Completed";
import Certificates from "./pages/Certificates";
import Rejected from "./pages/Rejected";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/hr" element={<HRDashboard />} />
        <Route path="/mentor" element={<MentorDashboard />} />
        <Route path="/add-intern" element={<AddIntern />} />
        <Route path="/interns" element={<InternList />} />
        <Route path="/assign-mentor" element={<AssignMentor />} />
        <Route path="/ongoing" element={<Ongoing />} />
        <Route path="/completed" element={<Completed />} />
        <Route path="/certificates" element={<Certificates />} />

<Route path="/rejected" element={<Rejected />} />  
    </Routes>
    </BrowserRouter>
  );
}

export default App;