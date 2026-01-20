import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div>
      {/* Header */}
      <div className="header">
        <h2>FitTrack</h2>
        <button onClick={handleLogout}>Logout</button>
      </div>

      {/* Dashboard Body */}
      <div className="dashboard">
        <h3>Welcome back 👋</h3>

        <div className="cards">
          <div className="card">
            <h4>Workouts</h4>
            <p>12</p>
          </div>

          <div className="card">
            <h4>Calories</h4>
            <p>2200</p>
          </div>

          <div className="card">
            <h4>Weight</h4>
            <p>70 kg</p>
          </div>

          <div className="card">
            <h4>Steps</h4>
            <p>8000</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
