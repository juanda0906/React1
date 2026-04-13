import "../styles/ColumnaIzquierda.css";

function ColumnaIzquierda() {
  const noticias = [
    { fecha: "dd/mm/aaaa", titulo: "Lorem ipsum dolor sit amet" },
    { fecha: "dd/mm/aaaa", titulo: "Consectetuer adipiscing elit" },
    { fecha: "dd/mm/aaaa", titulo: "Donec molestie nunc eu sapien" },
    { fecha: "dd/mm/aaaa", titulo: "Maecenas aliquam dolor eget metus" },
    { fecha: "dd/mm/aaaa", titulo: "Fusce tristique lorem id metus" },
  ];

  const enlaces = ["Proin placerat", "Nulla in felis", "Nam lurtus"];

  return (
    <div className="col-izquierda">
      <h4>Noticias</h4>
      <ul className="lista-noticias">
        {noticias.map((n, i) => (
          <li key={i}>
            <span className="fecha">{n.fecha}</span>
            <a href="#">{n.titulo}</a>
          </li>
        ))}
      </ul>

      <h4>Enlaces relacionados</h4>
      <ul className="lista-enlaces">
        {enlaces.map((e, i) => (
          <li key={i}><a href="#">{e}</a></li>
        ))}
      </ul>

      <div className="publicidad-box">
        <h4>Publicidad</h4>
        <p>Etiam fermentum, nisl tincidunt blandit interdum, massa velit posuere dolor.</p>
        <a href="#" className="seguir">Seguir leyendo...</a>
      </div>
    </div>
  );
}

export default ColumnaIzquierda;