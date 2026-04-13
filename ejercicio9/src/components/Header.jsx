import "../styles/Header.css";

function Header() {
  return (
    <div className="header">
      <span className="logotipo">Logotipo</span>
      <div className="buscar">
        <label>Buscar</label>
        <input type="text" />
      </div>
    </div>
  );
}

export default Header;