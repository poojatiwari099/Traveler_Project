import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import Destinations from "./pages/Destinations";
import Packages from "./pages/Packages";
import Gallery from "./pages/Gallery";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Booking from "./pages/Booking";
import Login from "./pages/Login";
import Signup from "./pages/SignUp";
import ForgetPass from "./pages/ForgetPass";
import DestinationDetails from "./pages/DestinationsDetails"; // Make sure this filename matches
// import PackagesDetails from './pages/PackagesDetails'

// Components
import Header from "./Components/Header";
import Footer from "./Components/Footer";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gradient-to-b from-white via-slate-50 to-slate-100">
        {/* Header */}
        <Header />

        {/* Main content */}
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/packages" element={<Packages />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forgetpass" element={<ForgetPass />} />
            <Route path="/destinationsdetails" element={<DestinationDetails />} /> 
             {/* <Route path="/PackagesDetails" element={<PackagesDetails />} /> */}
          </Routes>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}
