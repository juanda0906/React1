import { useState } from "react";
import "./App.css";
import Titulo from "./components/Titulo";
import Miniaturas from "./components/Miniaturas";
import Visor from "./components/Visor";

import casa1 from "./image/casa1.jpg";
import casa2 from "./image/casa2.jpg";
import casa3 from "./image/casa3.jpg";
import casa4 from "./image/casa4.jpg";

const imagenes = [casa1, casa2, casa3, casa4];

function App() {
  const [imagenActual, setImagenActual] = useState(imagenes[0]);

  return (
    <div className="app">
      <Titulo />
      <div className="cuerpo">
        <Miniaturas imagenes={imagenes} alSeleccionar={setImagenActual} />
        <Visor imagen={imagenActual} />
      </div>
    </div>
  );
}

export default App;