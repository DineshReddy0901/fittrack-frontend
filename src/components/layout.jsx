import { Outlet, useNavigate } from "react-router-dom";

function Layout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // later we will clear token here
    navigate("/login");
  };

  return (
    <div className="app-layout">
      {/* Header */}
      <header className="header">
        <h2>FitTrack</h2>
        <button onClick={handleLogout}>Logout</button>
      </header>

      {/* Body */}
      <div className="body">
        {/* Sidebar */}
        <aside className="sidebar">
          <button onClick={() => navigate("/dashboard")}>Dashboard</button>
          <button onClick={() => navigate("/workouts")}>Workouts</button>
          <button onClick={() => navigate("/profile")}>Profile</button>
          <button onClick={() => navigate("/schedule")}>Schedule</button>
          <button onClick={() => navigate("/history")}>History</button>


        </aside>

        {/* Page Content */}
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Layout;
