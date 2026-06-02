import React from 'react';
import { BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import Contact from './pages/Contact';
import CountryPage from './pages/CountryPage';
import AboutUs from './pages/AboutUs';
import CategoryDetailPage from './pages/CategoryDetailPage';
import './App.css';

function App() {
  return (
    <Router>
      <Header />
      <div className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/hakkımızda" element={<AboutUs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/:countryName" element={<CountryPage />} />
          <Route path="/country/:countryName/:visaType" element={<CountryPage />} />
          <Route path="/country/:countryName/:visaType/:category" element={<CategoryDetailPage />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;