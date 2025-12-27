import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import IMAGES from "../Config/Images";
import SearchBar from "./SearchBar";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      {/* Removed header-glass and added solid white background with shadow */}
    
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img
            src="img/TravelX.png"
            alt="logo"
            className="w-12 h-12 object-cover rounded-full shadow-sm"
          />
          <div>
            <div
              className="text-lg font-semibold"
              style={{ color: "var(--charcoal)" }}
            >
              Ram Travels
            </div>
            <div className="text-xs text-gray-800">
              Curated Luxury Experiences
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-6 font-bold">
          <NavItem to="/">Home</NavItem>
          <NavItem to="/destinations">Destinations</NavItem>
          <NavItem to="/packages">Packages</NavItem>
          <NavItem to="/gallery">Gallery</NavItem>
          <NavItem to="/about">About</NavItem>
          <NavItem to="/contact">Contact</NavItem>
          <div className="space-x-2">
            <Link
              to="/Login"
              className="ml-4 p-2 bg-blue-500 text-white font-semibold rounded-full shadow-md hover:bg-blue-700 transition-colors duration-300"
            >
              Login
            </Link>
            <Link
              to="/SignUp"
              className="ml-4 p-2 bg-blue-500 text-white font-semibold rounded-full shadow-md hover:bg-blue-700 transition-colors duration-300"
            >
              Sign Up
            </Link>
            <Link
              to="/booking"
              className="ml-4 px-6 py-3 bg-blue-500 text-white font-semibold rounded-full shadow-md hover:bg-blue-700 transition-colors duration-300"
            >
              Book Now
            </Link>
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <div className="lg:hidden">
          <button 
            onClick={() => setOpen(!open)} 
            className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
          >
            <svg
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden bg-white border-t border-gray-200 shadow-lg"
        >
          <div className="px-4 py-4 flex flex-col gap-2">
            <MobileLink to="/" onClick={() => setOpen(false)}>
              Home
            </MobileLink>
            <MobileLink to="/destinations" onClick={() => setOpen(false)}>
              Destinations
            </MobileLink>
            <MobileLink to="/packages" onClick={() => setOpen(false)}>
              Packages
            </MobileLink>
            <MobileLink to="/gallery" onClick={() => setOpen(false)}>
              Gallery
            </MobileLink>
            <MobileLink to="/about" onClick={() => setOpen(false)}>
              About
            </MobileLink>
            <MobileLink to="/contact" onClick={() => setOpen(false)}>
              Contact
            </MobileLink>
            
            {/* Mobile Auth Buttons */}
            <div className="mt-4 space-y-3 border-t pt-4">
              <Link
                to="/Login"
                onClick={() => setOpen(false)}
                className="block w-full text-center px-4 py-2 bg-blue-500 text-white font-semibold rounded-full shadow-md hover:bg-blue-700 transition-colors duration-300"
              >
                Login
              </Link>
              <Link
                to="/SignUp"
                onClick={() => setOpen(false)}
                className="block w-full text-center px-4 py-2 bg-blue-500 text-white font-semibold rounded-full shadow-md hover:bg-blue-700 transition-colors duration-300"
              >
                Sign Up
              </Link>
              <Link
                to="/booking"
                onClick={() => setOpen(false)}
                className="block w-full text-center px-4 py-3 bg-blue-600 text-white font-semibold rounded-full shadow-md hover:bg-blue-700 transition-colors duration-300"
              >
                Book Now
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </header>
  );
}

function NavItem({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `text-sm transition-colors duration-300 ${
          isActive
            ? "text-black font-semibold"
            : "text-blue-600 hover:text-black"
        }`
      }
    >
      {children}
    </NavLink>
  );
}

function MobileLink({ to, children, onClick }) {
  return (
    <Link 
      to={to} 
      onClick={onClick} 
      className="py-3 px-2 text-blue-600 hover:text-black hover:bg-gray-50 transition-colors duration-300 border-b border-gray-100 rounded-lg"
    >
      {children}
    </Link>
  );
}