import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    
    <div
      className="bg-dark text-white p-3"
      style={{ width: "240px", minHeight: "100vh" }}
    >
      <h4 className="mb-4">OccuTrack</h4>

      <ul className="nav flex-column">
        <li className="nav-item mb-2">
          <Link className="nav-link text-white" to="/">
            Dashboard
          </Link>
        </li>
        <li className="nav-item mb-2">
          <Link className="nav-link text-white" to="/history">
            History
          </Link>
        </li>
        <li className="nav-item mb-2">
          <Link className="nav-link text-white" to="/reports">
            Reports
          </Link>
        </li>
        <li className="nav-item mb-2">
          <Link className="nav-link text-white" to="/schedule">
            Schedule
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
