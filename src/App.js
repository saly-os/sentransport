import './App.css';
import Header from './Header';
import Footer from './Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <main className="contenu">
        <p>Bienvenue ! Cette application vous aide a trouver votre ligne de bus a Dakar.</p>

        <section className="stats">
          <div className="statistique">
            <h2>10 lignes</h2>
            <p>Reseau DDD</p>
          </div>

          <div className="statistique">
            <h2>150 arrets</h2>
            <p>Dans Dakar</p>
          </div>

          <div className="statistique">
            <h2>25 bus</h2>
            <p>En circulation</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
