import { useState } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Tarjetas from "./components/Tarjetas";
import Grafica from "./components/Grafica";

function App() {
  const [seccion, setSeccion] = useState("Dashboard");

  return (
    <div className="app">
      <Sidebar seccion={seccion} alSeleccionar={setSeccion} />
      <div className="contenido">
        <Topbar />
        <Tarjetas />
        <Grafica />
      </div>
    </div>
  );
}

export default App;