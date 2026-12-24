import React, { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Header from './Component/Header/header'
import Register from './Pages/Register/register'
import Login from './Pages/Login/login'
import Dashboard from './Pages/Dashboard/dashboard'
import PropertyTypeSelect from './Pages/Property/PropertyTypeSelect'
import AddProperty from './Pages/Property/AddProperty'
import PropertyLayout from './Pages/Property/PropertyLayout'
import PropertyDetail from './Pages/Property/PropertyDetail'
import Home from './Pages/Home/home'
import Footer from './Component/Footer/footer'
import Properies from './Pages/Properties/properies'
import Sell from './Pages/Sell/sell'
import ContactUs from './Pages/ContactUs/contactUs'

function AppContent() {
  const location = useLocation();
  const isPropertyDetailPage = location.pathname.match(/^\/property\/[^/]+$/);

  React.useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
  }, [location.pathname]);

  useEffect(() => {
    const handleWheel = (e) => {
      const activeElement = document.activeElement;

      if (activeElement && activeElement.type === "number") {
        activeElement.blur();
      }
    };

    document.addEventListener("wheel", handleWheel);

    return () => {
      document.removeEventListener("wheel", handleWheel);
    };
  }, []);

  return (
    <div>
      <Header isBlackBg={isPropertyDetailPage} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/your-properties" element={<Dashboard />} />
        <Route path="/property/:propertyId" element={<PropertyDetail />} />
        <Route path="/property" element={<Properies />} />
        <Route path="/sell" element={<Sell />} />
        <Route path="/contact-us" element={<ContactUs />} />

        <Route element={<PropertyLayout />}>
          <Route path="/add-property" element={<PropertyTypeSelect />} />
          <Route path="/add-property/:propertyType" element={<AddProperty />} />
          <Route path="/edit-property/:propertyType/:id" element={<AddProperty />} />
        </Route>
      </Routes>
      <Footer />
    </div>
  )
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App
