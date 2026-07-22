import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import { initialInterns } from "./data/internData";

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
  const [interns, setInterns] = useState(initialInterns);

  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/hr" element={<HRDashboard />} />

        <Route path="/mentor" element={<MentorDashboard />} />

        <Route
          path="/interns"
          element={
            <InternList
              interns={interns}
              setInterns={setInterns}
            />
          }
        />

        <Route
          path="/add-intern"
          element={
            <AddIntern
              interns={interns}
              setInterns={setInterns}
            />
          }
        />

        <Route
          path="/assign-mentor"
          element={
            <AssignMentor
              interns={interns}
              setInterns={setInterns}
            />
          }
        />

        <Route
          path="/ongoing"
          element={
            <Ongoing
              interns={interns}
              setInterns={setInterns}
            />
          }
        />

        <Route
          path="/completed"
          element={
            <Completed
              interns={interns}
              setInterns={setInterns}
            />
          }
        />

        <Route
          path="/certificates"
          element={
            <Certificates
              interns={interns}
              setInterns={setInterns}
            />
          }
        />

        <Route
          path="/rejected"
          element={
            <Rejected
              interns={interns}
              setInterns={setInterns}
            />
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;