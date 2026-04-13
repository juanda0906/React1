import "../styles/Post.css";

function Post({ dia, diaSemana, titulo, texto }) {
  return (
    <div className="post">
      <div className="fecha">
        <span className="numero">{dia}</span>
        <span className="dia-semana">{diaSemana}</span>
      </div>
      <div className="contenido">
        <h2>{titulo}</h2>
        <p>{texto}</p>
      </div>
    </div>
  );
}

export default Post;