import { useState } from "react";
import "../styles/Navbar.css";

function Navbar() {
  const [submenuVisible, setSubmenuVisible] = useState(false);

  return (
    <nav className="navbar">
      <ul className="menu">
        <li><a href="#">Home</a></li>
        <li className="tiene-submenu" onMouseEnter={() => setSubmenuVisible(true)} onMouseLeave={() => setSubmenuVisible(false)}>
          <a href="#" className="activo">Photos</a>
          {submenuVisible && (
            <ul className="submenu">
              <li><a href="#">Family</a></li>
              <li><a href="#">Vacations</a></li>
            </ul>
          )}
        </li>
        <li><a href="#">Videos</a></li>
        <li><a href="#">Contact</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;