import "../styles/ColumnaRerecha.css";

function ColumnaRerecha() {
  const secciones = [
    {
      titulo: "Phasellus blandit",
      color: "naranja",
      texto: "Praesent sodales imperdiet augue. Mauris lorem felis, semper eu, tincidunt eu, sollicitudin eget, sem. Nulla facilisi.",
    },
    {
      titulo: "Nullam vel turpis",
      color: "naranja",
      texto: "Donec commodo, turpis vel venenatis sollicitudin, quam ante convallis justo, sed eleifend justo lectus quis sapien.",
    },
  ];

  return (
    <div className="col-derecha">
      {secciones.map((s, i) => (
        <div key={i} className="seccion-derecha">
          <h4 className={`titulo-derecha ${s.color}`}>{s.titulo}</h4>
          <p>{s.texto}</p>
          <a href="#" className="seguir">Seguir leyendo...</a>
        </div>
      ))}
    </div>
  );
}

export default ColumnaRerecha;