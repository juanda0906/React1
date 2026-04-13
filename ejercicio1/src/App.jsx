import './styles/App.css';
import Header from './components/Header';
import ContactColumn from './components/Contact';
import MainColumn from './components/MainColumn';
import NewsColumn from './components/NewsColumn';
import Footer from './components/Footer';

const mainText = `contenido: El mundo avanza a pasos agigantados en tecnología e innovación. 
Cada día surgen nuevas herramientas que facilitan la vida de las personas 
y transforman la manera en que trabajamos y nos comunicamos. Los expertos 
aseguran que los próximos años traerán cambios aún más profundos en todas 
las industrias. Desde la inteligencia artificial hasta las energías 
renovables, el futuro se presenta lleno de posibilidades. Es importante 
mantenerse informado y adaptarse a estos cambios para no quedarse atrás 
en un mundo que no para de evolucionar.`;

function App() {
  return (
    <div className="page-wrapper">
      <Header title="Noticias del Día" />

      <div className="columns">
        <ContactColumn title="Contact" />
        <MainColumn title="Lo Más Destacado" content={mainText} />
        <NewsColumn title="Últimas Noticias" />
      </div>

      <Footer text="© 2026 Todos los derechos reservados" />
    </div>
  );
}

export default App;
