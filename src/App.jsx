import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from "./components/Navbar";
import { About } from './Pages/About';
import { Portfolio } from './Pages/Portfolio';
import { Contact } from './Pages/Contact';


export default function App() {
  return (
    <Router>
      <div className="size-full bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950">
        <Navbar />
        
        <Routes>
          <Route path="/about" element={<About />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}
