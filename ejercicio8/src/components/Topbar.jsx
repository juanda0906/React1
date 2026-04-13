import "../styles/Topbar.css";

function Topbar() {
  return (
    <div className="topbar">
      <h1 className="topbar-titulo">Dashboard</h1>
      <div className="topbar-iconos">
        <div className="notificacion">
          <span>🔔</span>
          <span className="noti-badge">7</span>
        </div>
        <span className="avatar">👤</span>
      </div>
    </div>
  );
}

export default Topbar;