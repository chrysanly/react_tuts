import { Link, Outlet } from "react-router-dom";

function Dashboard() {
  return (
    <div>
      <ul>
        <li>
          <Link to="profile">Profile</Link>
        </li>
        <li>
          <Link to="settings">Settings</Link>
        </li>
      </ul>

      <Outlet />
      <h1>Dashboard</h1>
    </div>
  );
}

export default Dashboard;
