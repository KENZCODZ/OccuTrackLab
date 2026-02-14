import "../styles/dashboard.css";
import StatCard from "../components/StatCard";

function Dashboard() {
  return (
    <div className="dashboard">
      <h2 className="page-title">Dashboard Overview</h2>

      <div className="stats-grid">
        <StatCard title="Current Occupancy" value="18" color="blue" />
        <StatCard title="Max Capacity" value="30" color="green" />
        <StatCard title="Available Seats" value="12" color="orange" />
        <StatCard title="Status" value="Open" color="cyan" />
      </div>
    </div>
  );
}

export default Dashboard;
