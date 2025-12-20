import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Layout/Navbar';
import Hero from './components/Layout/Hero';
import Services from './components/Sections/Services';
import FluidBackground from './components/Canvas/FluidBackground';
import Projects from './components/Sections/Projects';
import Recommendations from './components/Sections/Recommendations';
import Blog from './pages/Blog';

function App() {
  return (
    <Router>
      <div className="App">
        <FluidBackground />
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={
              <>
                <Hero />
                <Services />
                <Projects />
                <Recommendations />
              </>
            } />
            <Route path="/blog" element={<Blog />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
