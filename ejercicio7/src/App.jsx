import { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import BotonAgregar from "./components/BotonAgregar";
import TablaPosts from "./components/TablaPosts";

const postsIniciales = [
  { fecha: "1/3/2018", titulo: "Post One", categoria: "Web Development" },
  { fecha: "1/3/2018", titulo: "Post Two", categoria: "Android Development" },
  { fecha: "1/4/2018", titulo: "Post Three", categoria: "iOS Development" },
];

function App() {
  const [posts, setPosts] = useState(postsIniciales);

  function agregarPost() {
    const nuevo = {
      fecha: new Date().toLocaleDateString(),
      titulo: `Post ${posts.length + 1}`,
      categoria: "New Category",
    };
    setPosts([...posts, nuevo]);
  }

  function eliminarPost(index) {
    const nuevos = posts.filter((_, i) => i !== index);
    setPosts(nuevos);
  }

  return (
    <div className="app">
      <Navbar />
      <div className="contenido">
        <BotonAgregar alAgregar={agregarPost} />
        <TablaPosts posts={posts} alEliminar={eliminarPost} />
      </div>
    </div>
  );
}

export default App;