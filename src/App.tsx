import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Booking from './pages/Booking';
import Fleet from './pages/Fleet';
import Locations from './pages/Locations';
import Calculator from './pages/Calculator';
import SpecialOffers from './pages/SpecialOffers';
import MaintenanceScheduler from './pages/MaintenanceScheduler';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/fleet" element={<Fleet />} />
            <Route path="/locations" element={<Locations />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/calculator" element={<Calculator />} />
            <Route path="/maintenance" element={<MaintenanceScheduler />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
