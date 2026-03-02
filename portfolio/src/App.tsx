import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certifications from './components/Certifications';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
      </main>
      <footer className="footer">
        <div className="container">
          // AMEY AVASTHI © {new Date().getFullYear()}
        </div>
      </footer>
    </div>
  );
}

export default App;
