import "../styles/Navegacion.css";

function Navegacion({ continentes, seleccionado, alSeleccionar }) {
  return (
    <nav className="navegacion">
      {continentes.map((continente, index) => (
        <span key={index}>
          <a href="#" className={seleccionado === continente.nombre ? "activo" : ""} onClick={(e) => { e.preventDefault(); alSeleccionar(continente); }}>
            {continente.nombre}
          </a>
          {index < continentes.length - 1 && <span className="separador"> | </span>}
        </span>
      ))}
    </nav>
  );
}

export default Navegacion;