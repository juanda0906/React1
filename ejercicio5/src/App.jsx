import "./App.css";
import Navbar from "./components/Navbar";
import Post from "./components/Post";

const posts = [
  { dia: 23, diaSemana: "Friday", titulo: "Title of First Post", texto: "This is the text of my first post" },
  { dia: 24, diaSemana: "Saturday", titulo: "Title of Second Post", texto: "This is the text of my second post" },
  { dia: 25, diaSemana: "Sunday", titulo: "Title of Third Post", texto: "This is the text of my third post" },
];

function App() {
  return (
    <div className="app">
      <Navbar />
      <div className="posts">
        {posts.map((post, index) => (
          <Post
            key={index}
            dia={post.dia}
            diaSemana={post.diaSemana}
            titulo={post.titulo}
            texto={post.texto}
          />
        ))}
      </div>
    </div>
  );
}

export default App;