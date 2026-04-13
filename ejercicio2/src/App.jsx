import './App.css';
import Cabecera from './components/Cabecera';
import Menu from './components/Menu';
import Contenidos from './components/Contenidos';
import Lateral from './components/Lateral';
import Footer from './components/footer';

function App() {
  return (
    <div className="app">
      <Cabecera />
      <div className="body">
        <Menu />
        <Contenidos />
        <Lateral />
      </div>
      <Footer />
    </div>
  );
}

export default App;