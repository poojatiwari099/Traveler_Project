// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import IMAGES from "../Config/Images";
// import CountUp from "react-countup";

// export default function Destinations() {
//   const navigate = useNavigate();
//   const [selectedCategory, setSelectedCategory] = useState("all");

//   // Enhanced destinations with detailed information
//   const enhancedDestinations = [
//     {
//       ...IMAGES.destinations[0],
//       id: "maldives",
//       name: "Maldives",
//       rating: 4.9,
//       reviews: 284,
//       category: "beach",
//       duration: "5-10 Days",
//       price: "$2,500 - $8,000",
//       exclusive: true,
//       popular: true,
//       description: "Crystal clear waters and pristine white sand beaches await in this tropical paradise.",
//       about: "The Maldives is a tropical nation in the Indian Ocean composed of 26 ring-shaped atolls, which are made up of more than 1,000 coral islands. It's known for its beaches, blue lagoons and extensive reefs."
//     },
//     {
//       ...IMAGES.destinations[1],
//       id: "switzerland",
//       name: "Switzerland",
//       rating: 4.8,
//       reviews: 192,
//       category: "mountain",
//       duration: "7-14 Days",
//       price: "$3,000 - $10,000",
//       exclusive: true,
//       popular: true,
//       description: "Majestic Alps, pristine lakes, and charming villages in the heart of Europe.",
//       about: "Switzerland is a mountainous Central European country, home to numerous lakes, villages and the high peaks of the Alps. Its cities contain medieval quarters, with landmarks like capital Bern's Zytglogge clock tower and Lucerne's wooden chapel bridge."
//     },
//     {
//       ...IMAGES.destinations[2],
//       id: "Bali",
//       name: "Bali",
//       rating: 4.7,
//       reviews: 156,
//       category: "city",
//       duration: "4-7 Days",
//       price: "$1,800 - $5,000",
//       exclusive: false,
//       popular: true,
//       description: "The city of love, art, and gastronomy with iconic landmarks and romantic ambiance.",
//       about: "Paris, France's capital, is a major European city and a global center for art, fashion, gastronomy and culture. Its 19th-century cityscape is crisscrossed by wide boulevards and the River Seine."
//     },
//     {
//       ...IMAGES.destinations[3],
//       id: "Kashmir",
//       name: "Kashmir",
//       rating: 4.8,
//       reviews: 218,
//       category: "cultural",
//       duration: "7-12 Days",
//       price: "$1,200 - $4,000",
//       exclusive: false,
//       popular: true,
//       description: "Spiritual retreats, lush rice terraces, and vibrant cultural experiences.",
//       about: "Bali is an Indonesian island known for its forested volcanic mountains, iconic rice paddies, beaches and coral reefs. The island is home to religious sites such as cliffside Uluwatu Temple."
//     },
//     {
//       ...IMAGES.destinations[4],
//       id: "Paris",
//       name: "Paris",
//       rating: 4.6,
//       reviews: 173,
//       category: "city",
//       duration: "5-8 Days",
//       price: "$2,000 - $6,000",
//       exclusive: true,
//       popular: false,
//       description: "Ultra-modern architecture, luxury shopping, and vibrant nightlife scene.",
//       about: "Dubai is a city and emirate in the United Arab Emirates known for luxury shopping, ultramodern architecture and a lively nightlife scene. Burj Khalifa, an 830m-tall tower, dominates the skyscraper-filled skyline."
//     },
//     {
//       ...IMAGES.destinations[5],
//       id: "Dubai",
//       name: "Dubai",
//       rating: 4.9,
//       reviews: 134,
//       category: "beach",
//       duration: "4-7 Days",
//       price: "$1,500 - $4,500",
//       exclusive: true,
//       popular: true,
//       description: "Stunning sunsets, white-washed buildings, and crystal-clear Aegean waters.",
//       about: "Santorini is one of the Cyclades islands in the Aegean Sea. It was devastated by a volcanic eruption in the 16th century BC, forever shaping its rugged landscape. The whitewashed, cubiform houses of its 2 principal towns, Fira and Oia, cling to cliffs above an underwater caldera."
//     }
//   ];

//   const categories = [
//     { id: "all", name: "All Destinations", icon: "🌍" },
//     { id: "beach", name: "Beach Getaways", icon: "🏖️" },
//     { id: "mountain", name: "Mountain Retreats", icon: "⛰️" },
//     { id: "city", name: "City Breaks", icon: "🏙️" },
//     { id: "cultural", name: "Cultural Experiences", icon: "🎭" }
//   ];

//   const filteredDestinations = selectedCategory === "all"
//     ? enhancedDestinations
//     : enhancedDestinations.filter(d => d.category === selectedCategory);

//   return (
//     <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
//       {/* Hero Section */}
//       <section
//         className="relative py-20 bg-cover bg-center bg-no-repeat"
//         style={{ backgroundImage: "url('/img/hero6.jpeg')" }}
//       >
//         <div className="absolute inset-0 bg-black/40"></div>
//         <div className="relative max-w-7xl mx-auto px-4 text-center text-white">
//           <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 font-playfair">
//             Discover <span className="text-blue-500">Extraordinary</span>
//           </h1>
//           <p className="text-lg md:text-xl lg:text-2xl mb-8 max-w-3xl mx-auto font-light">
//             Curated luxury destinations that redefine the art of travel
//           </p>
//           <div className="flex justify-center">
//             <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 md:p-8 max-w-2xl">
//               <p className="text-base md:text-lg mb-3 md:mb-4">
//                 "Travel is the only thing you buy that makes you richer"
//               </p>
//               <p className="text-blue-300 font-semibold">- Anonymous</p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Category Filter */}
//       <section className="py-12 bg-white border-b">
//         <div className="max-w-7xl mx-auto px-4">
//           <div className="text-center mb-8">
//             <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-playfair">
//               Explore by <span className="text-blue-500">Experience</span>
//             </h2>
//             <p className="text-gray-600 max-w-2xl mx-auto">
//               Filter through our exclusive collection of handpicked destinations
//             </p>
//           </div>

//           <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-8">
//             {categories.map(category => (
//               <button
//                 key={category.id}
//                 onClick={() => setSelectedCategory(category.id)}
//                 className={`flex items-center gap-2 px-4 py-3 md:px-6 md:py-3 rounded-full transition-all duration-300 transform hover:scale-105 text-sm md:text-base ${
//                   selectedCategory === category.id
//                     ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-2xl"
//                     : "bg-white text-gray-700 border border-gray-200 hover:border-blue-400 shadow-lg"
//                 }`}
//               >
//                 <span className="text-xl">{category.icon}</span>
//                 <span className="font-semibold">{category.name}</span>
//               </button>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Destinations Grid */}
//       <section className="py-16 bg-gray-50">
//         <div className="max-w-7xl mx-auto px-4">
//           <div className="text-center mb-12">
//             <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-gray-800 font-playfair">
//               Luxury <span className="text-blue-500">Destinations</span>
//             </h2>
//             <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
//               Discover our handpicked selection of the world's most extraordinary places
//             </p>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
//             {filteredDestinations.map((destination, index) => (
//               <div
//                 key={index}
//                 className="relative rounded-2xl md:rounded-3xl overflow-hidden shadow-xl md:shadow-2xl bg-white cursor-pointer transition-all duration-500 hover:shadow-2xl group"
//               >
//                 {/* Badges */}
//                 <div className="absolute top-3 left-3 md:top-4 md:left-4 z-20 flex flex-wrap gap-2">
//                   {destination.exclusive && (
//                     <span className="bg-yellow-400 text-black px-2 py-1 md:px-3 md:py-1 rounded-full text-xs md:text-sm font-semibold shadow-lg">
//                       ⭐ Exclusive
//                     </span>
//                   )}
//                   {destination.popular && (
//                     <span className="bg-red-500 text-white px-2 py-1 md:px-3 md:py-1 rounded-full text-xs md:text-sm font-semibold shadow-lg">
//                       🔥 Popular
//                     </span>
//                   )}
//                 </div>

//                 {/* Destination Image */}
//                 <div className="relative h-64 md:h-80 overflow-hidden">
//                   <img
//                     src={destination.img}
//                     alt={destination.name}
//                     className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
//                   />
//                   {/* Price & Duration */}
//                   <div className="absolute bottom-3 left-3 md:bottom-4 md:left-4 text-white">
//                     <div className="text-xl md:text-2xl font-bold">{destination.price}</div>
//                     <div className="text-xs md:text-sm opacity-90">{destination.duration}</div>
//                   </div>
//                   {/* Rating */}
//                   <div className="absolute bottom-3 right-3 md:bottom-4 md:right-4 text-white">
//                     <div className="flex items-center gap-1">
//                       <span className="text-yellow-400 text-sm md:text-base">⭐</span>
//                       <span className="font-bold text-sm md:text-base">{destination.rating}</span>
//                       <span className="text-xs md:text-sm opacity-80">({destination.reviews})</span>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Content */}
//                 <div className="p-4 md:p-6">
//                   <div className="flex justify-between items-start mb-3">
//                     <h3 className="text-xl md:text-2xl font-bold text-gray-800">{destination.name}</h3>
//                     <span className="text-xs md:text-sm text-white bg-blue-500 px-2 py-1 rounded-full capitalize">
//                       {destination.category}
//                     </span>
//                   </div>

//                   <p className="text-gray-600 text-sm md:text-base mb-4">{destination.description}</p>

//                   <div className="flex items-center justify-between">
//                     <div className="flex gap-2">
//                       <button
//                         onClick={() => navigate("/booking", { state: { destination } })}
//                         className="px-4 py-2 md:px-6 md:py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-semibold text-sm md:text-base shadow-lg hover:scale-105 transition-transform"
//                       >
//                         Book Now
//                       </button>
//                       <button
//                         onClick={() => navigate("/DestinationsDetails", { state: { destination } })}
//                         className="px-4 py-2 md:px-6 md:py-2 border border-gray-300 text-gray-700 rounded-full font-semibold text-sm md:text-base hover:border-blue-400 hover:text-blue-600 transition-all duration-300"
//                       >
//                         View Details
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Statistics Section */}
//       <section className="py-16 bg-white">
//         <div className="max-w-7xl mx-auto px-4">
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-center">
//             <div className="p-4 md:p-6">
//               <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-blue-600 mb-2">
//                 <CountUp end={50} duration={2} />+
//               </div>
//               <div className="text-gray-600 font-semibold text-sm md:text-base">Luxury Destinations</div>
//             </div>
//             <div className="p-4 md:p-6">
//               <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-purple-600 mb-2">
//                 <CountUp end={10000} duration={2} separator="," />+
//               </div>
//               <div className="text-gray-600 font-semibold text-sm md:text-base">Happy Travelers</div>
//             </div>
//             <div className="p-4 md:p-6">
//               <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-pink-600 mb-2">
//                 <CountUp end={98} duration={2} />%
//               </div>
//               <div className="text-gray-600 font-semibold text-sm md:text-base">Satisfaction Rate</div>
//             </div>
//             <div className="p-4 md:p-6">
//               <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-yellow-500 mb-2">
//                 <CountUp end={24} duration={2} />/7
//               </div>
//               <div className="text-gray-600 font-semibold text-sm md:text-base">Support</div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       {/* <section className="py-16 md:py-20 bg-gradient-to-r from-blue-500 to-purple-600 text-white">
//         <div className="max-w-4xl mx-auto px-4 text-center">
//           <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-playfair">
//             Ready for Your <span className="text-yellow-300">Dream</span> Vacation?
//           </h2>
//           <p className="text-lg md:text-xl mb-8 opacity-90">
//             Let our travel experts craft the perfect luxury experience just for you
//           </p>
//           <div className="flex flex-col sm:flex-row gap-4 justify-center">
//             <button
//               onClick={() => navigate("/booking")}
//               className="px-6 py-3 md:px-8 md:py-4 bg-white text-blue-600 rounded-full font-bold text-base md:text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
//             >
//               Start Planning
//             </button>
//             <button
//               onClick={() => navigate("/contact")}
//               className="px-6 py-3 md:px-8 md:py-4 border-2 border-white text-white rounded-full font-bold text-base md:text-lg hover:bg-white hover:text-blue-600 transition-all duration-300 transform hover:scale-105"
//             >
//               Speak to Expert
//             </button>
//           </div>
//         </div>
//       </section> */}
//     </div>
//   );
// }

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import IMAGES from "../Config/Images";
import CountUp from "react-countup";

export default function Destinations() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("all");
const [email, setEmail] = useState("");
const [isSubscribed, setIsSubscribed] = useState(false);

const handleSubscribe = (e) => {
  e.preventDefault();
  if (!email) {
    alert("Please enter your email address");
    return;
  }
  
  if (!/\S+@\S+\.\S+/.test(email)) {
    alert("Please enter a valid email address");
    return;
  }
  
  // Here you would typically send the email to your backend
  console.log("Subscribed email:", email);
  setIsSubscribed(true);
  setEmail("");
  
  setTimeout(() => {
    setIsSubscribed(false);
  }, 5000);
};
  // Enhanced destinations with detailed information
  const enhancedDestinations = [
    {
      ...IMAGES.destinations[0],
      id: "maldives",
      name: "Maldives",
      rating: 4.9,
      reviews: 284,
      category: "beach",
      duration: "5-10 Days",
      price: "$2,500 - $8,000",
      exclusive: true,
      popular: true,
      description:
        "Crystal clear waters and pristine white sand beaches await in this tropical paradise.",
      about:
        "The Maldives is a tropical nation in the Indian Ocean composed of 26 ring-shaped atolls, which are made up of more than 1,000 coral islands. It's known for its beaches, blue lagoons and extensive reefs.",
    },
    {
      ...IMAGES.destinations[1],
      id: "switzerland",
      name: "Switzerland",
      rating: 4.8,
      reviews: 192,
      category: "mountain",
      duration: "7-14 Days",
      price: "$3,000 - $10,000",
      exclusive: true,
      popular: true,
      description:
        "Majestic Alps, pristine lakes, and charming villages in the heart of Europe.",
      about:
        "Switzerland is a mountainous Central European country, home to numerous lakes, villages and the high peaks of the Alps. Its cities contain medieval quarters, with landmarks like capital Bern's Zytglogge clock tower and Lucerne's wooden chapel bridge.",
    },
    {
      ...IMAGES.destinations[2],
      id: "bali",
      name: "Bali",
      rating: 4.7,
      reviews: 156,
      category: "cultural",
      duration: "4-7 Days",
      price: "$1,800 - $5,000",
      exclusive: false,
      popular: true,
      description:
        "Spiritual retreats, lush rice terraces, and vibrant cultural experiences.",
      about:
        "Bali is an Indonesian island known for its forested volcanic mountains, iconic rice paddies, beaches and coral reefs. The island is home to religious sites such as cliffside Uluwatu Temple.",
    },
    {
      ...IMAGES.destinations[3],
      id: "kashmir",
      name: "Kashmir",
      rating: 4.8,
      reviews: 218,
      category: "mountain",
      duration: "7-12 Days",
      price: "$1,200 - $4,000",
      exclusive: false,
      popular: true,
      description:
        "Heaven on earth with stunning valleys, serene lakes, and snow-capped mountains.",
      about:
        "Kashmir is often called 'Paradise on Earth' with its breathtaking landscapes, beautiful gardens, and pristine lakes. It's known for its rich culture, handicrafts, and warm hospitality.",
    },
    {
      ...IMAGES.destinations[4],
      id: "paris",
      name: "Paris",
      rating: 4.6,
      reviews: 173,
      category: "city",
      duration: "5-8 Days",
      price: "$2,000 - $6,000",
      exclusive: true,
      popular: false,
      description:
        "The city of love, art, and gastronomy with iconic landmarks and romantic ambiance.",
      about:
        "Paris, France's capital, is a major European city and a global center for art, fashion, gastronomy and culture. Its 19th-century cityscape is crisscrossed by wide boulevards and the River Seine.",
    },
    {
      ...IMAGES.destinations[5],
      id: "dubai",
      name: "Dubai",
      rating: 4.9,
      reviews: 134,
      category: "city",
      duration: "4-7 Days",
      price: "$1,500 - $4,500",
      exclusive: true,
      popular: true,
      description:
        "Ultra-modern architecture, luxury shopping, and vibrant nightlife scene.",
      about:
        "Dubai is a city and emirate in the United Arab Emirates known for luxury shopping, ultramodern architecture and a lively nightlife scene. Burj Khalifa, an 830m-tall tower, dominates the skyscraper-filled skyline.",
    },
  ];

  const categories = [
    { id: "all", name: "All Destinations", icon: "🌍" },
    { id: "beach", name: "Beach Getaways", icon: "🏖️" },
    { id: "mountain", name: "Mountain Retreats", icon: "⛰️" },
    { id: "city", name: "City Breaks", icon: "🏙️" },
    { id: "cultural", name: "Cultural Experiences", icon: "🎭" },
  ];

  const filteredDestinations =
    selectedCategory === "all"
      ? enhancedDestinations
      : enhancedDestinations.filter((d) => d.category === selectedCategory);

  // Popular destinations for carousel
  const popularDestinations = enhancedDestinations.filter((d) => d.popular);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section
        className="relative py-16 md:py-20 lg:py-24 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/img/hero6.jpeg')" }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center text-white">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 md:mb-6 font-playfair leading-tight">
            Discover <span className="text-blue-600">Extraordinary</span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl mb-6 md:mb-8 max-w-3xl mx-auto font-light leading-relaxed">
            Curated luxury destinations that redefine the art of travel
          </p>
          <div className="flex justify-center">
            <div className="bg-white/20 backdrop-blur-sm rounded-xl md:rounded-2xl p-4 md:p-6 lg:p-8 max-w-2xl">
              <p className="text-base sm:text-lg md:text-xl mb-2 md:mb-3 lg:mb-4 leading-relaxed">
                "Travel is the only thing you buy that makes you richer"
              </p>
              <p className="text-blue-600 font-semibold text-sm md:text-base">
                - Anonymous
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats Bar */}
      <section className="bg-blue-500 text-white py-6 md:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 text-center">
            <div>
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-yellow-300 mb-1 md:mb-2">
                <CountUp end={50} duration={2} />+
              </div>
              <div className="text-xs sm:text-sm uppercase tracking-wider text-white/90">
                Destinations
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-green-300 mb-1 md:mb-2">
                <CountUp end={10000} duration={2} separator="," />+
              </div>
              <div className="text-xs sm:text-sm uppercase tracking-wider text-white/90">
                Travelers
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-pink-300 mb-1 md:mb-2">
                <CountUp end={98} duration={2} />%
              </div>
              <div className="text-xs sm:text-sm uppercase tracking-wider text-white/90">
                Satisfaction
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-cyan-300 mb-1 md:mb-2">
                <CountUp end={24} duration={2} />
                /7
              </div>
              <div className="text-xs sm:text-sm uppercase tracking-wider text-white/90">
                Support
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 md:py-12 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-6 md:mb-8">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-3 md:mb-4 font-playfair">
              Explore by <span className="text-blue-500">Experience</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">
              Filter through our exclusive collection of handpicked destinations
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 md:gap-3 lg:gap-4 mb-6 md:mb-8">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-3 py-2 md:px-4 md:py-3 lg:px-6 lg:py-3 rounded-full transition-all duration-300 transform hover:scale-105 text-xs md:text-sm lg:text-base ${
                  selectedCategory === category.id
                    ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-2xl"
                    : "bg-white text-gray-700 border border-gray-200 hover:border-blue-400 shadow-lg"
                }`}
              >
                <span className="text-lg md:text-xl">{category.icon}</span>
                <span className="font-semibold">{category.name}</span>
              </button>
            ))}
          </div>

          {/* Active Results Count */}
          <div className="text-center">
            <p className="text-gray-500 text-sm md:text-base">
              Showing {filteredDestinations.length} of{" "}
              {enhancedDestinations.length} destinations
            </p>
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4 text-gray-800 font-playfair">
              Luxury <span className="text-blue-500">Destinations</span>
            </h2>
            <p className="text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
              Discover our handpicked selection of the world's most
              extraordinary places
            </p>
          </div>

          {filteredDestinations.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🏝️</div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                No destinations found
              </h3>
              <p className="text-gray-500">
                Try selecting a different category to see more options.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
              {filteredDestinations.map((destination, index) => (
                <div
                  key={index}
                  className="relative rounded-xl md:rounded-2xl lg:rounded-3xl overflow-hidden shadow-lg md:shadow-xl lg:shadow-2xl bg-white cursor-pointer transition-all duration-500 hover:shadow-2xl group"
                >
                  {/* Badges */}
                  <div className="absolute top-2 left-2 md:top-3 md:left-3 lg:top-4 lg:left-4 z-20 flex flex-wrap gap-1 md:gap-2">
                    {destination.exclusive && (
                      <span className="bg-yellow-400 text-black px-2 py-1 md:px-3 md:py-1 rounded-full text-xs md:text-sm font-semibold shadow-lg">
                        ⭐ Exclusive
                      </span>
                    )}
                    {destination.popular && (
                      <span className="bg-red-500 text-white px-2 py-1 md:px-3 md:py-1 rounded-full text-xs md:text-sm font-semibold shadow-lg">
                        🔥 Popular
                      </span>
                    )}
                  </div>

                  {/* Destination Image */}
                  <div className="relative h-48 sm:h-56 md:h-64 lg:h-72 xl:h-80 overflow-hidden">
                    <img
                      src={destination.img}
                      alt={destination.name}
                      className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
                    />
                    {/* Price & Duration */}
                    <div className="absolute bottom-2 left-2 md:bottom-3 md:left-3 lg:bottom-4 lg:left-4 text-white">
                      <div className="text-lg sm:text-xl md:text-2xl font-bold">
                        {destination.price}
                      </div>
                      <div className="text-xs md:text-sm opacity-90">
                        {destination.duration}
                      </div>
                    </div>
                    {/* Rating */}
                    <div className="absolute bottom-2 right-2 md:bottom-3 md:right-3 lg:bottom-4 lg:right-4 text-white">
                      <div className="flex items-center gap-1">
                        <span className="text-yellow-400 text-sm md:text-base">
                          ⭐
                        </span>
                        <span className="font-bold text-sm md:text-base">
                          {destination.rating}
                        </span>
                        <span className="text-xs md:text-sm opacity-80">
                          ({destination.reviews})
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-3 sm:p-4 md:p-5 lg:p-6">
                    <div className="flex justify-between items-start mb-2 md:mb-3">
                      <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 line-clamp-1">
                        {destination.name}
                      </h3>
                      <span className="text-xs md:text-sm text-white bg-blue-500 px-2 py-1 rounded-full capitalize flex-shrink-0 ml-2">
                        {destination.category}
                      </span>
                    </div>

                    <p className="text-gray-600 text-sm md:text-base mb-3 md:mb-4 line-clamp-2">
                      {destination.description}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex gap-2">
                        <button
                          onClick={() =>
                            navigate("/booking", { state: { destination } })
                          }
                          className="px-3 py-2 md:px-4 md:py-2 lg:px-6 lg:py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-semibold text-xs md:text-sm lg:text-base shadow-lg hover:scale-105 transition-transform"
                        >
                          Book Now
                        </button>
                        <button
                          onClick={() =>
                            navigate("/DestinationsDetails", {
                              state: { destination },
                            })
                          }
                          className="px-3 py-2 md:px-4 md:py-2 lg:px-6 lg:py-2 border border-gray-300 text-gray-700 rounded-full font-semibold text-xs md:text-sm lg:text-base hover:border-blue-400 hover:text-blue-600 transition-all duration-300"
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4 text-gray-800 font-playfair">
              Why Choose <span className="text-blue-500">Our Destinations</span>
            </h2>
            <p className="text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
              Experience the difference with our carefully curated luxury
              destinations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              {
                icon: "🏆",
                title: "Handpicked Locations",
                description:
                  "Every destination is personally vetted by our travel experts for quality and authenticity",
              },
              {
                icon: "⭐",
                title: "Exclusive Access",
                description:
                  "Get VIP treatment and access to hidden gems not available to regular tourists",
              },
              {
                icon: "🛡️",
                title: "Safety First",
                description:
                  "All our destinations meet the highest safety and security standards for peace of mind",
              },
              {
                icon: "💎",
                title: "Luxury Standards",
                description:
                  "Only properties and experiences that meet our luxury criteria make the cut",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="text-center p-4 md:p-6 group hover:transform hover:scale-105 transition-all duration-300"
              >
                <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:rotate-12 transition-transform duration-300">
                  <span className="text-2xl md:text-3xl">{feature.icon}</span>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-2 md:mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm md:text-base">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4 text-gray-800 font-playfair">
              Traveler <span className="text-blue-500">Stories</span>
            </h2>
            <p className="text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
              Hear from our guests about their unforgettable experiences
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                name: "Sarah Johnson",
                location: "New York",
                text: "The Maldives experience was beyond my wildest dreams. Every moment was pure magic!",
                rating: 5,
                destination: "Maldives",
              },
              {
                name: "Michael Chen",
                location: "Singapore",
                text: "Switzerland's alpine beauty combined with luxury accommodations made it the perfect vacation.",
                rating: 5,
                destination: "Switzerland",
              },
              {
                name: "Emma Rodriguez",
                location: "London",
                text: "Bali's cultural richness and spiritual energy transformed my perspective on travel.",
                rating: 5,
                destination: "Bali",
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-xl md:rounded-2xl shadow-lg p-4 md:p-6"
              >
                <div className="flex items-center gap-1 mb-3 md:mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span
                      key={i}
                      className="text-yellow-400 text-base md:text-lg"
                    >
                      ⭐
                    </span>
                  ))}
                </div>
                <p className="text-gray-600 mb-3 md:mb-4 italic text-sm md:text-base">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-gray-800 text-base md:text-lg">
                      {testimonial.name}
                    </div>
                    <div className="text-gray-500 text-sm md:text-base">
                      {testimonial.location}
                    </div>
                  </div>
                  <div className="text-blue-500 font-semibold text-sm md:text-base">
                    {testimonial.destination}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
     <section className="py-12 md:py-16 bg-blue-500 text-white">
  <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
    <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 md:mb-4 font-playfair">
      Stay <span className="text-blue-800">Inspired</span>
    </h2>
    
    {isSubscribed ? (
      <div className="bg-green-500 text-white p-4 rounded-lg max-w-md mx-auto">
        <p className="text-lg font-semibold">🎉 Thank you for subscribing!</p>
        <p className="text-sm mt-2">You'll receive our latest travel updates soon.</p>
      </div>
    ) : (
      <>
        <p className="text-base md:text-lg lg:text-xl mb-6 md:mb-8 opacity-90 max-w-2xl mx-auto">
          Get exclusive travel insights and destination updates delivered to your inbox
        </p>
        <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 md:gap-4 max-w-md mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="flex-1 px-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-300 text-base"
            required
          />
          <button 
            type="submit"
            className="bg-blue-700 text-gray-900 px-6 py-3 rounded-lg font-bold text-base hover:bg-blue-900 transition-all duration-300 transform hover:scale-105"
          >
            Subscribe
          </button>
        </form>
        <p className="text-white/70 text-xs md:text-sm mt-3">
          No spam, unsubscribe at any time
        </p>
      </>
    )}
  </div>
</section>
    </div>
  );
}
