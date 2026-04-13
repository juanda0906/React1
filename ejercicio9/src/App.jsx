import "./App.css";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import ColumnaIzquierda from "./components/ColumnaIzquierda";
import ColumnaCentral from "./components/ColumnaCentral";
import ColumnaRerecha from "./components/ColumnaRerecha";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="app">
      <Header />
      <Navbar />
      <div className="cuerpo">
        <ColumnaIzquierda />
        <ColumnaCentral />
        <ColumnaRerecha />
      </div>
      <Footer />
    </div>
  );
}

export default App;