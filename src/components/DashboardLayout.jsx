import "../styles/dashboard.css";

function DashboardLayout({ children, role }) {
  return (
    <div className="dashboard">
      <div className="sidebar">
        <h3>Placement Portal</h3>
        <ul>
          <li>Dashboard</li>
          <li>Documents</li>
          <li>Status</li>
          <li>Profile</li>
        </ul>
      </div>

      <div className="main">
        <div className="header">
          <span>{role} Dashboard</span>
          <button className="logout-btn">Logout</button>
        </div>

        <div className="content">
          {children}
        </div>
      </div>
    </div>
  );
}

export default DashboardLayout;
