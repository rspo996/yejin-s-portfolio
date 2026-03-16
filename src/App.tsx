import { Header } from './components/Header/Header';
import { Hero } from './components/Hero/Hero';
import { Skills } from './components/Skills/Skills';
import { ProjectGrid } from './components/ProjectGrid/ProjectGrid';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <ProjectGrid />
        <Skills />
      </main>
    </div>
  );
}

export default App;
