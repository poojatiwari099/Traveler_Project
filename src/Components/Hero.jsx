import React, { useState, useEffect } from 'react';
import IMAGES from '../Config/Images';
import { motion } from 'framer-motion';
import SearchBar from './SearchBar';

export default function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const heroImages = [
    IMAGES.hero,
    '/img/hero1.png',
    '/img/hero2.jpeg',
    '/img/hero3.jpeg',
    '/img/hero4.jpeg',
    '/img/hero5.jpeg',
  ];

  // Auto-change images every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) =>
        prev === heroImages.length - 1 ? 0 : prev + 1
      );
    }, 3000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  const goToImage = (index) => setCurrentImageIndex(index);

  return (
    <section className="relative h-[520px] md:h-[620px] overflow-hidden bg-gray-900">
      {/* Slideshow */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        {heroImages.map((img, index) => (
          <motion.img
            key={index}
            src={img}
            alt={`Luxury Travel ${index + 1}`}
            className="absolute inset-0 w-full h-full object-cover brightness-90"
            initial={{ opacity: 0, scale: 1 }}
            animate={{
              opacity: index === currentImageIndex ? 1 : 0,
              scale: index === currentImageIndex ? 1.05 : 1,
            }}
            transition={{ duration: 1.2 }}
          />
        ))}

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40"></div>

        {/* Dots */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => goToImage(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentImageIndex
                  ? 'bg-white scale-125'
                  : 'bg-white/50 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="absolute inset-0 flex items-center z-10"
      >
        <div className="max-w-4xl mx-auto px-6 text-center w-full">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
            Discover journeys that feel custom-made
          </h1>
          <p className="mt-4 text-lg text-gray-100 max-w-2xl mx-auto">
            Bespoke itineraries, luxury stays and private experiences — designed for discerning travellers.
          </p>

          {/* Search Bar */}
          <div className="mt-8 max-w-2xl mx-auto">
            <SearchBar placeholder="Search destinations, packages, experiences..." />
          </div>

          {/* Buttons */}
          <div className="mt-8 flex flex-col md:flex-row items-center justify-center gap-4">
            <a
              href="/packages"
              className="px-6 py-3 rounded-full text-sm font-medium"
              style={{ background: 'var(--gold)', color: '#0b1220' }}
            >
              View Packages
            </a>
            <a
              href="/contact"
              className="px-6 py-3 rounded-full border text-white/90 border-white/20"
            >
              Request Callback
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
