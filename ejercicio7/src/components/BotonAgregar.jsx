import "../styles/BotonAgregar.css";

function BotonAgregar({ alAgregar }) {
  return (
    <div className="boton-contenedor">
      <button className="boton-agregar" onClick={alAgregar}>
        + Add Post
      </button>
    </div>
  );
}

export default BotonAgregar;