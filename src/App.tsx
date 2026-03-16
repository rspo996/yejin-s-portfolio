import { Header } from './components/Header/Header';
import { Hero } from './components/Hero/Hero';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        {/* Other sections will be added here */}
      </main>
    </div>
  );
}

export default App;
