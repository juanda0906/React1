import "../styles/Tarjetas.css";

function Tarjetas() {
  return (
    <div className="tarjetas">
      <div className="tarjeta morada">
        <span className="numero">15</span>
        <span className="etiqueta">Requests Proc...</span>
      </div>
      <div className="tarjeta verde">
        <span className="numero">30</span>
        <span className="etiqueta">Licenses Issued</span>
      </div>
    </div>
  );
}

export default Tarjetas;