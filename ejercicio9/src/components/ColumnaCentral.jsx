import "../styles/ColumnaCentral.css";

function ColumnaCentral() {
  const articulos = [
    {
      titulo: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit",
      texto: "Nullam est lacus, suscipit ut, dapibus quis, condimentum ac, risus. Vivamus vestibulum. Ipsum sollicitudin faucibus pharetra, dolor metus fringilla dui, vel aliquet pede diam tempor tortor.",
    },
    {
      titulo: "Vivamus lobortis turpis ac ante fringilla faucibus",
      texto: "Quisque eget ipsum. Donec commodo, turpis vel venenatis sollicitudin, quam ante convallis justo, sed eleifend justo lectus quis sapien. Ut consequat libero eget est.",
    },
  ];

  return (
    <div className="col-central">
      {articulos.map((art, i) => (
        <div key={i} className="articulo">
          <h2>{art.titulo}</h2>
          <div className="articulo-cuerpo">
            <div className="imagen-placeholder"></div>
            <p>{art.texto}</p>
          </div>
          <a href="#" className="seguir">Seguir leyendo...</a>
        </div>
      ))}
    </div>
  );
}

export default ColumnaCentral;