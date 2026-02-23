import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";

function Dashboard() {
  return (
    <div className="page">
      <h2>📊 Dashboard</h2>
      <p>Welcome to the dashboard page.</p>
    </div>
  );
}

function Profile() {
  return (
    <div className="page">
      <h2>👤 Profile</h2>
      <p>This is the profile page.</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="container">
        <h1 className="title">Multi-Page SPA Demo</h1>

        <nav className="nav">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/profile">Profile</Link>
        </nav>

        <div className="content">
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;