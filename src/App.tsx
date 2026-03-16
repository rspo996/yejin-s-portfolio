import { Header } from './components/Header/Header';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        {/* Sections will be added here */}
        <section style={{ height: '200vh' }}>
          {/* Temporary spacer to test sticky header */}
        </section>
      </main>
    </div>
  );
}

export default App;
