import "../styles/TablaPosts.css";

function TablaPosts({ posts, alEliminar }) {
  return (
    <div className="tabla-contenedor">
      <h2>Recent Posts</h2>
      <table className="tabla">
        <thead>
          <tr>
            <th>Date Posted</th>
            <th>Title</th>
            <th>Category</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post, index) => (
            <tr key={index}>
              <td>{post.fecha}</td>
              <td>{post.titulo}</td>
              <td>{post.categoria}</td>
              <td>
                <button className="btn-eliminar" onClick={() => alEliminar(index)}>
                  🗑
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TablaPosts;