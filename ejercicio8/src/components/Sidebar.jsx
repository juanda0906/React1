import "../styles/Sidebar.css";

function Sidebar({ seccion, alSeleccionar }) {
  const links = [
    { nombre: "Dashboard", icono: "⊙" },
    { nombre: "Hardware", icono: "⚙" },
    { nombre: "Software", icono: "◎" },
    { nombre: "Issued Licenses", icono: "▣" },
    { nombre: "Requests", icono: "↗", badge: "10 New" },
    { nombre: "About", icono: "ⓘ" },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-marca">
        <span className="asset">Asset</span> Management
      </div>
      <ul className="sidebar-links">
        {links.map((link, index) => (
          <li key={index} className={seccion === link.nombre ? "activo" : ""} onClick={() => alSeleccionar(link.nombre)}>
            <span className="icono">{link.icono}</span>
            {link.nombre}
            {link.badge && <span className="badge">{link.badge}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar;