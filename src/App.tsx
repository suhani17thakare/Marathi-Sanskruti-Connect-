import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

import Layout from './components/Layout';
import Home from './pages/Home';
import Auth from './pages/Auth';
import Festivals from './pages/Festivals';
import Heritage from './pages/Heritage';
import Arts from './pages/Arts';
import Food from './pages/Food';
import Books from './pages/Books';
import Games from './pages/Games';
import Feedback from './pages/Feedback';

function App() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: false,
      mirror: true,
    });
    
    // Geolocation tip
    if (navigator.geolocation) {
      // Just a mock check
      console.log('Welcome, fellow Maharashtrian! 🚩');
    }
  }, []);

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/festivals" element={<Festivals />} />
          <Route path="/heritage" element={<Heritage />} />
          <Route path="/arts" element={<Arts />} />
          <Route path="/food" element={<Food />} />
          <Route path="/books" element={<Books />} />
          <Route path="/games" element={<Games />} />
          <Route path="/feedback" element={<Feedback />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
