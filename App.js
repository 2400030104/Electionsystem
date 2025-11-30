import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Import components
import Navbar from "./components/Navbar";
import WelcomeScreen from "./components/WelcomeScreen";
import RoleSelection from "./components/RoleSelection";

// Import dashboards
import AdminDashboard from "./components/Dashboard/AdminDashboard";
import CitizenDashboard from "./components/Dashboard/CitizenDashboard";
import ObserverDashboard from "./components/Dashboard/ObserverDashboard";
import AnalystDashboard from "./components/Dashboard/AnalystDashboard";

function App() {
  // Global state for elections and votes
  const [elections, setElections] = useState([]);
  const [votes, setVotes] = useState({});

  return (
    <Router>
      <div>
        <Navbar />

        <Routes>
          <Route path="/" element={<WelcomeScreen />} />
          <Route path="/roles" element={<RoleSelection />} />

          {/* Dashboards */}
          <Route
            path="/admin"
            element={<AdminDashboard elections={elections} setElections={setElections} />}
          />
          <Route
            path="/citizen"
            element={<CitizenDashboard elections={elections} votes={votes} setVotes={setVotes} />}
          />
          <Route
            path="/observer"
            element={<ObserverDashboard elections={elections} votes={votes} />}
          />
          <Route
            path="/analyst"
            element={<AnalystDashboard elections={elections} votes={votes} />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
