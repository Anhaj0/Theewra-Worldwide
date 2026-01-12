import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
      <footer style={{ background: '#1C2533', color: 'white', padding: '4rem 0', textAlign: 'center', fontSize: '0.9rem' }}>
        <div className="container">
          <p style={{ opacity: 0.7 }}>&copy; {new Date().getFullYear()} Theewra Worldwide. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
