


import React, { useRef, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import IMAGES from "../Config/Images";
import SearchBar from "../Components/SearchBar";
import { motion, AnimatePresence } from "framer-motion";
import CountUp from "react-countup";

export default function Home() {
  const navigate = useNavigate();
  const destinations = IMAGES.destinations;
  const scrollRef = useRef(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Hero images for slideshow
  const heroImages = [
    IMAGES.hero || 
    "/img/hero1.png",
    "/img/hero2.jpeg",
    "/img/hero3.jpeg", 
    "/img/hero4.jpeg",
    "/img/hero5.jpeg"
  ].filter(Boolean);

  // Auto change hero image every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === heroImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [heroImages.length]);

  const goToImage = (index) => {
    setCurrentImageIndex(index);
  };

  // Luxury destinations data with images
  const luxuryDestinations = [
    {
      name: "Santorini Luxury Villas",
      desc: "Private infinity pools with Caldera views",
      price: "$1,200/night",
      exclusive: true,
      image: "/img/luxury1.jpeg"
    },
    {
      name: "Maldives Overwater Bungalow", 
      desc: "Private butler & underwater restaurant access",
      price: "$2,500/night",
      exclusive: true,
      image: "/img/luxury2.jpeg"
    },
    {
      name: "Swiss Alps Chalet",
      desc: "Ski-in/ski-out with private chef", 
      price: "$1,800/night",
      exclusive: true,
      image: "/img/luxury3.jpeg"
    }
  ];

  // Auto-scroll for destinations
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let scrollPos = 0;
    const totalScrollWidth = scrollContainer.scrollWidth / 2;

    const interval = setInterval(() => {
      scrollPos += 1;
      if (scrollPos >= totalScrollWidth) {
        scrollPos = 0;
      }
      scrollContainer.scrollLeft = scrollPos;
    }, 20);

    return () => clearInterval(interval);
  }, []);

  // Handle image errors
  const handleImageError = (e, imagePath) => {
    console.error(`Failed to load image: ${imagePath}`);
    e.target.src = "/img/fallback.jpg";
  };

  return (
    <main className="bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section with Slideshow */}
      <section className="relative h-screen min-h-[600px] md:min-h-[800px] overflow-hidden">
        <div className="absolute inset-0">
          <AnimatePresence mode='wait'>
            <motion.img
              key={currentImageIndex}
              src={heroImages[currentImageIndex]}
              alt="Luxury Travel Destination"
              className="w-full h-full object-cover"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              onError={(e) => handleImageError(e, heroImages[currentImageIndex])}
            />
          </AnimatePresence>
          
        </div>

        {/* Dots Indicator */}
        <div className="absolute bottom-4 md:bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => goToImage(index)}
              className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-all duration-300`}
            />
          ))}
        </div>
        
        <div className="relative z-10 h-full flex flex-col justify-center items-center text-white text-center px-4 sm:px-6">
          <div className="max-w-4xl mx-auto w-full">
            <motion.div 
              initial={{opacity:0, y:20}} 
              animate={{opacity:1, y:0}} 
              transition={{duration:0.8}}
              className="mb-6 md:mb-8"
            >
              <span className="bg-blue-500 text-gray-900 px-4 py-2 md:px-6 md:py-3 rounded-full text-sm md:text-xl font-semibold uppercase tracking-wider gold-glow inline-block">
                Premium Travel Experiences
              </span>
            </motion.div>
            
            <motion.h1 
              initial={{opacity:0, y:20}} 
              animate={{opacity:1, y:0}} 
              transition={{duration:0.8, delay:0.2}}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl xl:text-8xl font-bold mb-4 md:mb-6 font-playfair leading-tight"
            >
              Explore the World
              <span className="block text-blue-400 mt-2 md:mt-4">in Luxury</span>
            </motion.h1>
            
            <motion.p 
              initial={{opacity:0, y:20}} 
              animate={{opacity:1, y:0}} 
              transition={{duration:0.8, delay:0.4}}
              className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl mb-6 md:mb-8 max-w-3xl mx-auto font-light leading-relaxed px-2"
            >
              Curated journeys, exclusive access, and unparalleled service for the discerning traveler
            </motion.p>
            
            <motion.div 
              initial={{opacity:0, y:20}} 
              animate={{opacity:1, y:0}} 
              transition={{duration:0.8, delay:0.6}}
              className="mb-8 md:mb-12 max-w-2xl mx-auto w-full px-2"
            >
              <SearchBar placeholder="Search luxury destinations, villas, experiences..." />
            </motion.div>
            
            <motion.div 
              initial={{opacity:0, y:20}} 
              animate={{opacity:1, y:0}} 
              transition={{duration:0.8, delay:0.8}}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center"
            >
              <button 
                onClick={() => navigate('/booking')}
                className="bg-blue-500 hover:bg-blue-900 text-gray-900 px-6 py-3 sm:px-8 sm:py-4 rounded-lg font-semibold text-sm sm:text-base md:text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl w-full sm:w-auto text-center"
              >
                Book Exclusive Experience
              </button>
              <button 
                onClick={() => navigate('/destinations')}
                className="border-2 border-white hover:bg-white hover:text-gray-900 px-6 py-3 sm:px-8 sm:py-4 rounded-lg font-semibold text-sm sm:text-base md:text-lg transition-all duration-300 w-full sm:w-auto text-center"
              >
                View Collections
              </button>
            </motion.div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-4 md:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-20">
          <div className="w-5 h-8 md:w-6 md:h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-2 md:h-3 bg-white rounded-full mt-1 md:mt-2"></div>
          </div>
        </div>
      </section>

      {/* Statistics Bar */}
     <section className="bg-blue-500 text-white py-8 md:py-12">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 text-center">
          <div>
            <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-1 md:mb-2">
              <CountUp end={500} duration={2} />+
            </div>
            <div className="text-xs sm:text-sm uppercase tracking-wider">Luxury Partners</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-700 mb-1 md:mb-2">
              <CountUp end={300_000} duration={2} separator="," />+
            </div>
            <div className="text-xs sm:text-sm uppercase tracking-wider">Elite Members</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-purple-900 mb-1 md:mb-2">
              <CountUp end={120} duration={2} />+
            </div>
            <div className="text-xs sm:text-sm uppercase tracking-wider">Countries</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-black mb-1 md:mb-2">
              <CountUp end={24} duration={2} />/7
            </div>
            <div className="text-xs sm:text-sm uppercase tracking-wider">Concierge</div>
          </div>
        </div>
      </div>
    </section>

      {/* Luxury Collection */}
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 md:mb-4 font-playfair">
              Curated <span className="text-blue-600">Luxury</span> Collection
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-2">
              Discover our handpicked selection of extraordinary destinations and experiences
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-8 md:mb-12">
            {luxuryDestinations.map((destination, index) => (
              <div key={index} className="group relative bg-white rounded-xl md:rounded-2xl overflow-hidden shadow-lg md:shadow-2xl hover:shadow-xl md:hover:shadow-3xl transition-all duration-500">
                {destination.exclusive && (
                  <div className="absolute top-3 right-3 md:top-4 md:right-4 z-10">
                    <span className="bg-blue-500 text-gray-900 px-2 py-1 md:px-3 md:py-1 rounded-full text-xs md:text-sm font-semibold">
                      Exclusive
                    </span>
                  </div>
                )}
                <div className="h-48 sm:h-56 md:h-64 relative overflow-hidden">
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    onError={(e) => handleImageError(e, destination.image)}
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-500"></div>
                  <div className="absolute bottom-3 left-3 md:bottom-4 md:left-4 text-white">
                    <div className="text-lg sm:text-xl md:text-2xl font-bold">{destination.price}</div>
                  </div>
                </div>
                <div className="p-4 sm:p-5 md:p-6">
                  <h3 className="text-xl sm:text-2xl font-bold mb-2 text-gray-800">{destination.name}</h3>
                  <p className="text-gray-600 text-sm sm:text-base mb-3 md:mb-4">{destination.desc}</p>
                  <button 
                    onClick={() => navigate('/booking')}
                    className="bg-blue-500 w-full hover:bg-blue-700 text-gray-900 py-2 sm:py-3 rounded-lg font-semibold text-sm sm:text-base transition-all duration-300 transform group-hover:scale-105"
                  >
                    Reserve Experience
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Infinite Auto-Scrolling Carousel */}
      <section className="w-full py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 md:mb-4 font-playfair">
              Popular <span className="text-blue-600">Destinations</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-2">
              Explore our most sought-after travel destinations around the globe
            </p>
          </div>

          <div
            ref={scrollRef}
            className="flex space-x-4 md:space-x-8 overflow-x-hidden px-2 md:px-4 py-4 md:py-8"
          >
            {[...destinations, ...destinations].map((d, index) => (
              <div
                key={index}
                className="slide min-w-[280px] sm:min-w-[320px] md:min-w-[400px] flex-shrink-0 rounded-xl md:rounded-2xl overflow-hidden shadow-lg md:shadow-2xl bg-white group hover:shadow-xl md:hover:shadow-3xl transition-all duration-500"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={d.img}
                    alt={d.name}
                    className="w-full h-48 sm:h-56 md:h-72 object-cover group-hover:scale-110 transition-transform duration-700"
                    onError={(e) => handleImageError(e, d.img)}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-3 left-3 md:bottom-4 md:left-4 text-white">
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold">{d.name}</h3>
                  </div>
                </div>
                <div className="p-4 sm:p-5 md:p-6 text-center flex flex-col gap-2 md:gap-3">
                  <p className="text-gray-600 text-sm sm:text-base md:text-lg">{d.desc}</p>
                  <div className="flex justify-center gap-2 md:gap-3 mt-1 md:mt-2">
                    <button
                      onClick={() => navigate(`/destinations`)}
                      className="px-4 py-2 sm:px-5 sm:py-2.5 md:px-6 md:py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 font-semibold text-xs sm:text-sm md:text-base"
                    >
                      View Details
                    </button>
                    <button
                      onClick={() => navigate(`/booking`)}
                      className="px-4 py-2 sm:px-5 sm:py-2.5 md:px-6 md:py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all duration-300 transform hover:scale-105 font-semibold text-xs sm:text-sm md:text-base"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section - Enhanced */}
      <section className="py-12 md:py-20 bg-white relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-0 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 bg-yellow-50 rounded-full -translate-x-16 sm:-translate-x-24 md:-translate-x-32 -translate-y-16 sm:-translate-y-24 md:-translate-y-32"></div>
        <div className="absolute bottom-0 right-0 w-48 h-48 sm:w-64 sm:h-64 md:w-96 md:h-96 bg-yellow-50 rounded-full translate-x-24 sm:translate-x-32 md:translate-x-48 translate-y-24 sm:translate-y-32 md:translate-y-48"></div>
        
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center mb-8 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 md:mb-4 font-playfair">
              Why Choose <span className="text-blue-600">Excellence</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-2">
              Experience travel redefined with our unparalleled services and exclusive benefits
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-8 md:mb-16">
            {/* Exclusive Value */}
            <div className="group bg-white rounded-xl md:rounded-2xl overflow-hidden shadow-lg md:shadow-2xl hover:shadow-xl md:hover:shadow-3xl transition-all duration-500 border border-gray-100 hover:border-blue-300">
              <div className="h-40 sm:h-44 md:h-48 bg-gradient-to-br from-blue-400 to-blue-600 relative overflow-hidden">
                <img 
                  src="/img/Exclusivevalue.webp" 
                  alt="Exclusive Value" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  onError={(e) => handleImageError(e, "/img/Exclusivevalue.webp")}
                />
                <div className="absolute inset-0 bg-blue-600/20"></div>
              </div>
              <div className="p-4 sm:p-6 md:p-8">
                <h3 className="text-xl sm:text-2xl font-bold mb-3 md:mb-4 text-gray-800">Exclusive Value</h3>
                <p className="text-gray-600 text-sm sm:text-base mb-3 md:mb-4 leading-relaxed">
                  With 500+ premium suppliers and the purchasing power of 300 million elite members, 
                  we deliver unmatched value on luxury experiences.
                </p>
                <ul className="text-gray-500 text-sm sm:text-base space-y-1 md:space-y-2">
                  <li className="flex items-center">
                    <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-blue-500 rounded-full mr-2 md:mr-3"></span>
                    Best price guarantee
                  </li>
                  <li className="flex items-center">
                    <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-blue-500 rounded-full mr-2 md:mr-3"></span>
                    Member-only deals
                  </li>
                  <li className="flex items-center">
                    <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-blue-500 rounded-full mr-2 md:mr-3"></span>
                    Complimentary upgrades
                  </li>
                </ul>
              </div>
            </div>

            {/* 24/7 Concierge Excellence */}
            <div className="group bg-white rounded-xl md:rounded-2xl overflow-hidden shadow-lg md:shadow-2xl hover:shadow-xl md:hover:shadow-3xl transition-all duration-500 border border-gray-100 hover:border-blue-300 relative">
              <div className="h-40 sm:h-44 md:h-48 bg-gradient-to-br from-green-400 to-emerald-600 relative overflow-hidden">
                <img 
                  src="/img/ConciergeExcellence.jpg" 
                  alt="24/7 Concierge" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  onError={(e) => handleImageError(e, "/img/ConciergeExcellence.jpg")}
                />
                <div className="absolute inset-0 bg-emerald-600/20"></div>
              </div>
              <div className="p-4 sm:p-6 md:p-8">
                <h3 className="text-xl sm:text-2xl font-bold mb-3 md:mb-4 text-gray-800">24/7 Concierge Excellence</h3>
                <p className="text-gray-600 text-sm sm:text-base mb-3 md:mb-4 leading-relaxed">
                  Travel with absolute peace of mind knowing our award-winning team is available 
                  24/7 to cater to your every need.
                </p>
                <ul className="text-gray-500 text-sm sm:text-base space-y-1 md:space-y-2">
                  <li className="flex items-center">
                    <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-green-500 rounded-full mr-2 md:mr-3"></span>
                    Personal travel concierge
                  </li>
                  <li className="flex items-center">
                    <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-green-500 rounded-full mr-2 md:mr-3"></span>
                    Emergency support worldwide
                  </li>
                  <li className="flex items-center">
                    <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-green-500 rounded-full mr-2 md:mr-3"></span>
                    Multilingual assistance
                  </li>
                </ul>
              </div>
            </div>

            {/* Global Luxury Network */}
            <div className="group bg-white rounded-xl md:rounded-2xl overflow-hidden shadow-lg md:shadow-2xl hover:shadow-xl md:hover:shadow-3xl transition-all duration-500 border border-gray-100 hover:border-blue-300 md:col-span-2 lg:col-span-1">
              <div className="h-40 sm:h-44 md:h-48 bg-gradient-to-br from-purple-400 to-pink-600 relative overflow-hidden">
                <img 
                  src="/img/GlobalLuxuryNetwork.jpeg" 
                  alt="Global Network" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  onError={(e) => handleImageError(e, "/img/GlobalLuxuryNetwork.jpeg")}
                />
                <div className="absolute inset-0 bg-purple-600/20"></div>
              </div>
              <div className="p-4 sm:p-6 md:p-8">
                <h3 className="text-xl sm:text-2xl font-bold mb-3 md:mb-4 text-gray-800">Global Luxury Network</h3>
                <p className="text-gray-600 text-sm sm:text-base mb-3 md:mb-4 leading-relaxed">
                  Access an unparalleled network of luxury properties and experiences across 
                  every continent, carefully curated for discerning travelers.
                </p>
                <ul className="text-gray-500 text-sm sm:text-base space-y-1 md:space-y-2">
                  <li className="flex items-center">
                    <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-purple-500 rounded-full mr-2 md:mr-3"></span>
                    1.2M+ luxury properties
                  </li>
                  <li className="flex items-center">
                    <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-purple-500 rounded-full mr-2 md:mr-3"></span>
                    5,000+ global destinations
                  </li>
                  <li className="flex items-center">
                    <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-purple-500 rounded-full mr-2 md:mr-3"></span>
                    Private island resorts
                  </li>
                </ul>
              </div>
            </div>
          </div>  
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-12 md:py-20 bg-cyan-300 text-white">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 font-playfair">
            Begin Your <span className="text-blue-600">Extraordinary</span> Journey
          </h2>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 md:mb-8 max-w-3xl mx-auto opacity-90 px-2">
            Where luxury meets adventure, and every moment becomes a cherished memory
          </p>
          <button 
            onClick={() => navigate('/booking')}
            className="bg-cyan-500 hover:bg-cyan-600 hover:text-white text-white px-8 py-3 sm:px-10 sm:py-4 md:px-12 md:py-5 rounded-lg font-bold text-base sm:text-lg md:text-xl transition-all duration-300 transform hover:scale-105 shadow-2xl w-full sm:w-auto"
          >
            Start Planning Today
          </button>
        </div>
      </section>
    </main>
  );
}