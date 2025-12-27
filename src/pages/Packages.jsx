// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import IMAGES from "../Config/Images";

// import CountUp from "react-countup"; 

// export default function Packages() {
//   const navigate = useNavigate();
//   const [selectedCategory, setSelectedCategory] = useState("all");

//   // Enhanced packages data
//   const enhancedPackages = [
//     {
//       title: "Santorini Luxury Escape",
//       days: "7 Days/6 Nights",
//       price: "$12,500",
//       category: "luxury",
//       exclusive: true,
//       rating: 4.9,
//       reviews: 284,
//       includes: ["Private Villa", "Infinity Pool", "Personal Chef", "Yacht Tour", "Spa Treatments"],
//       image: IMAGES.santoriniLuxury || "img/2.jpeg",
//       tag: "Most Popular"
//     },
//     {
//       title: "Maldives Overwater Paradise",
//       days: "8Days/7Nights",
//       price: "$18,000",
//       category: "luxury",
//       exclusive: true,
//       rating: 4.8,
//       reviews: 192,
//       includes: ["Overwater Bungalow", "Private Butler", "Underwater Restaurant", "Spa", "Snorkeling"],
//       image: IMAGES.maldivesParadise || "img/1.jpeg",
//       tag: "Exclusive"
//     },
//     {
//       title: "Swiss Alps Luxury Chalet",
//       days: "6 Days / 5 Nights",
//       price: "$15,000",
//       category: "adventure",
//       exclusive: true,
//       rating: 4.7,
//       reviews: 156,
//       includes: ["Private Chalet", "Ski Instructor", "Helicopter Tour", "Fine Dining", "Spa"],
//       image: IMAGES.swissAlps || "img/4.jpeg",
//       tag: "Winter Special"
//     },
//     {
//       title: "Dubai Royal Experience",
//       days: "5 Days / 4 Nights",
//       price: "$9,800",
//       category: "luxury",
//       exclusive: false,
//       rating: 4.6,
//       reviews: 218,
//       includes: ["Burj Khalifa Suite", "Desert Safari", "Private Shopping", "Luxury Car", "Spa"],
//       image: IMAGES.dubaiLuxury || "img/6.jpeg"
//     },
//     {
//       title: "Bali Spiritual Retreat",
//       days: "10 Days / 9 Nights",
//       price: "$8,500",
//       category: "wellness",
//       exclusive: false,
//       rating: 4.8,
//       reviews: 173,
//       includes: ["Private Villa", "Yoga Sessions", "Healing Treatments", "Organic Meals", "Temple Tours"],
//       image: IMAGES.baliRetreat || "img/3.jpeg",
//       tag: "Wellness"
//     },
//     {
//       title: "Safari Luxury Adventure",
//       days: "9 Days / 8 Nights",
//       price: "$14,200",
//       category: "adventure",
//       exclusive: true,
//       rating: 4.9,
//       reviews: 134,
//       includes: ["Private Game Drives", "Luxury Tents", "Expert Guide", "Bush Dining", "Spa"],
//       image: IMAGES.safariLuxury || "img/5.jpeg",
//       tag: "Adventure"
//     }
//   ];

//   const categories = [
//     { id: "all", name: "All Packages", icon: "🌍" },
//     { id: "luxury", name: "Luxury Escapes", icon: "⭐" },
//     { id: "adventure", name: "Adventure", icon: "⛰️" },
//     { id: "wellness", name: "Wellness", icon: "🧘" },
//     { id: "romantic", name: "Romantic", icon: "💖" }
//   ];

//   const filteredPackages = selectedCategory === "all" 
//     ? enhancedPackages 
//     : enhancedPackages.filter(p => p.category === selectedCategory);

//   return (
//     <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">

//       {/* Hero Section */}
//       <section
//         className="relative py-24 overflow-hidden bg-cover bg-center bg-no-repeat"
//         style={{ backgroundImage: "url('img/hero7.jpeg')" }}
//       >
//         <div className="absolute inset-0 bg-black/20"></div>
//         <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-48 translate-x-48"></div>
//         <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/10 rounded-full translate-y-40 -translate-x-40"></div>

//         <div className="relative max-w-7xl mx-auto px-4 text-center text-white">
//           <h1 className="text-4xl md:text-6xl font-bold mb-6 font-playfair">
//             Luxury <span className="text-blue-500">Packages</span>
//           </h1>

//           <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto font-light">
//             Curated experiences that redefine luxury travel with unparalleled service and exclusivity
//           </p>

//            <div className="flex justify-center gap-4 flex-wrap">
//   <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-center w-40">
//     <div className="text-2xl font-bold text-blue-500">
//       <CountUp end={50} duration={2} />+
//     </div>
//     <div className="text-sm">Exclusive Packages</div>
//   </div>

//   <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-center w-40">
//     <div className="text-2xl font-bold text-pink-400">
//       <CountUp end={98} duration={2} />%
//     </div>
//     <div className="text-sm">Satisfaction Rate</div>
//   </div>

//   <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-center w-40">
//     <div className="text-2xl font-bold text-purple-900">
//       <CountUp end={24} duration={2} />/7
//     </div>
//     <div className="text-sm">Concierge Service</div>
//   </div>
// </div>
//         </div>
//       </section>

//       {/* Category Filter */}
//       <section className="py-12 bg-white border-b">
//         <div className="max-w-7xl mx-auto px-4 text-center mb-8">
//           <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-playfair">
//             Explore by <span className="text-gold-600">Experience</span>
//           </h2>
//           <p className="text-gray-600 max-w-2xl mx-auto">
//             Discover our handcrafted packages designed for the most discerning travelers
//           </p>
//         </div>
//         <div className="flex flex-wrap justify-center gap-4 mb-8">
//           {categories.map(category => (
//             <button
//               key={category.id}
//               onClick={() => setSelectedCategory(category.id)}
//               className={`flex items-center gap-3 px-6 py-4 rounded-2xl transition-all duration-300 transform hover:scale-105 ${
//                 selectedCategory === category.id
//                   ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-2xl"
//                   : "bg-white text-gray-700 border border-gray-200 hover:border-blue-400 shadow-lg hover:shadow-xl"
//               }`}
//             >
//               <span className="text-2xl">{category.icon}</span>
//               <span className="font-semibold text-lg">{category.name}</span>
//             </button>
//           ))}
//         </div>
//       </section>

//       {/* Packages Grid */}
//       <section className="py-16 bg-gray-50">
//         <div className="max-w-7xl mx-auto px-4">
//           <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
//             {filteredPackages.map((pkg, index) => (
//               <div
//                 key={index}
//                 className="group relative rounded-2xl overflow-hidden shadow-xl bg-white transform transition-all duration-500 hover:scale-105 hover:shadow-2xl"
//               >
//                 {/* Premium Badges */}
//                 <div className="absolute top-4 left-4 z-20 flex flex-wrap gap-2">
//                   {pkg.exclusive && (
//                     <span className="bg-gradient-to-r from-gold-400 to-gold-600 text-black px-3 py-2 rounded-full text-sm font-bold shadow-lg">
//                       ⭐ Exclusive
//                     </span>
//                   )}
//                   {pkg.tag && (
//                     <span className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-3 py-2 rounded-full text-sm font-bold shadow-lg">
//                       {pkg.tag}
//                     </span>
//                   )}
//                 </div>

//                 {/* Package Image */}
//                 <div className="relative h-72 overflow-hidden">
//                   <img
//                     src={pkg.image}
//                     alt={pkg.title}
//                     className="w-full h-full object-cover transform transition duration-700 group-hover:scale-110"
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent"></div>
//                   <div className="absolute bottom-3 left-3 text-white">
//                     <div className="flex items-center gap-1">
//                       <span className="text-gold-400 text-lg">⭐</span>
//                       <span className="font-bold text-lg">{pkg.rating}</span>
//                     </div>
//                     <span className="text-white/80 text-sm">({pkg.reviews} reviews)</span>
//                   </div>
//                 </div>

//                 {/* Package Content */}
//                 <div className="p-4">
//                   <div className="flex justify-between items-start mb-2">
//                     <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
//                       {pkg.title}
//                     </h3>
//                     <span className="text-sm text-white  bg-blue-500 px-2 py-1 rounded-full">
//                       {pkg.days}
//                     </span>
//                   </div>

//                   <div className="mb-3">
//                     <span className="text-2xl font-bold text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">
//                       {pkg.price}
//                     </span>
//                     <span className="text-gray-500 ml-1 text-sm">per person</span>
//                   </div>

//                   <div className="mb-4">
//                     <h4 className="font-semibold text-gray-700 mb-2">Includes:</h4>
//                     <div className="grid grid-cols-2 gap-2">
//                       {pkg.includes.slice(0, 4).map((item, idx) => (
//                         <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
//                           <span className="w-2 h-2 bg-green-500 rounded-full"></span>
//                           <span>{item}</span>
//                         </div>
//                       ))}
//                     </div>
//                   </div>

//                   <div className="flex gap-3">
//                     <button
//                       onClick={() => navigate("/booking")}
//                       className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-2 rounded-xl font-bold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow"
//                     >
//                       Book Now
//                     </button>
//                     <button
//                      onClick={() => navigate("/PackagesDetails", { state: { destination: d } })}

//                       className="px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:border-blue-400 hover:text-blue-600 transition-all duration-300"
//                     >
//                       Details
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Luxury Features Section */}
//       <section className="py-16 bg-white">
//         <div className="max-w-7xl mx-auto px-4">
//           <div className="text-center mb-12">
//             <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800 font-playfair">
//               Why Choose Our <span className="text-blue-600">Luxury Packages</span>
//             </h2>
//             <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//               Experience travel perfected with our exclusive amenities and personalized service
//             </p>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             {[
//               { icon: "🎯", title: "Tailored Experiences", description: "Every package is customized to your preferences with personal concierge service" },
//               { icon: "⭐", title: "Exclusive Access", description: "VIP treatment at top attractions, private tours, and members-only venues" },
//               { icon: "🛎️", title: "24/7 Support", description: "Round-the-clock dedicated support team for seamless travel experience" },
//               { icon: "🏨", title: "Luxury Accommodations", description: "5-star hotels, private villas, and exclusive resorts worldwide" },
//               { icon: "🍽️", title: "Gourmet Dining", description: "Michelin-star restaurants and private chef experiences included" },
//               { icon: "🚗", title: "Private Transport", description: "Luxury vehicles with professional drivers for all transfers" }
//             ].map((feature, index) => (
//               <div key={index} className="text-center p-6 group hover:transform hover:scale-105 transition-all duration-300">
//                 <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:rotate-12 transition-transform duration-300">
//                   <span className="text-3xl">{feature.icon}</span>
//                 </div>
//                 <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
//                 <p className="text-gray-600">{feature.description}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Testimonials */}
//       <section className="py-16 bg-blue-500 text-white">
//         <div className="max-w-7xl mx-auto px-4">
//           <div className="text-center mb-12">
//             <h3 className="text-3xl font-bold mb-4 font-playfair">
//               What Our <span className="text-gold-400">Guests</span> Say
//             </h3>
//             <p className="text-gray-300 max-w-2xl mx-auto">
//               Discover why luxury travelers choose us for their most memorable experiences
//             </p>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 font-semibold">
//             {[
//               { name: "Sarah Johnson", location: "New York", text: "The Santorini package exceeded all expectations. Every detail was perfect!", rating: 5 },
//               { name: "Michael Chen", location: "Singapore", text: "Professional service from start to finish. The Maldives experience was magical.", rating: 5 },
//               { name: "Emma Rodriguez", location: "London", text: "Worth every penny. The attention to detail and personalized service was incredible.", rating: 5 }
//             ].map((testimonial, index) => (
//               <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
//                 <div className="flex items-center gap-1 mb-4">
//                   {[...Array(testimonial.rating)].map((_, i) => (
//                     <span key={i} className="text-gold-400 text-lg">⭐</span>
//                   ))}
//                 </div>
//                 <p className="text-gray-200 mb-4 italic">"{testimonial.text}"</p>
//                 <div>
//                   <div className="font-semibold">{testimonial.name}</div>
//                   <div className="text-gray-400 text-sm">{testimonial.location}</div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//     </div>
//   );
// }



// // import React, { useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import IMAGES from "../Config/Images";
// // import CountUp from "react-countup";

// // export default function Packages() {
// //   const navigate = useNavigate();
// //   const [selectedCategory, setSelectedCategory] = useState("all");
// //   const [selectedPackage, setSelectedPackage] = useState(null);

// //   const enhancedPackages = [
// //     {
// //       title: "Santorini Luxury Escape",
// //       days: "7 Days/6 Nights",
// //       price: "$12,500",
// //       category: "luxury",
// //       exclusive: true,
// //       rating: 4.9,
// //       reviews: 284,
// //       includes: ["Private Villa", "Infinity Pool", "Personal Chef", "Yacht Tour", "Spa Treatments"],
// //       image: IMAGES.santoriniLuxury || "img/2.jpeg",
// //       tag: "Most Popular"
// //     },
// //     {
// //       title: "Maldives Overwater Paradise",
// //       days: "8 Days/7 Nights",
// //       price: "$18,000",
// //       category: "luxury",
// //       exclusive: true,
// //       rating: 4.8,
// //       reviews: 192,
// //       includes: ["Overwater Bungalow", "Private Butler", "Underwater Restaurant", "Spa", "Snorkeling"],
// //       image: IMAGES.maldivesParadise || "img/1.jpeg",
// //       tag: "Exclusive"
// //     },
// //     {
// //       title: "Swiss Alps Luxury Chalet",
// //       days: "6 Days / 5 Nights",
// //       price: "$15,000",
// //       category: "adventure",
// //       exclusive: true,
// //       rating: 4.7,
// //       reviews: 156,
// //       includes: ["Private Chalet", "Ski Instructor", "Helicopter Tour", "Fine Dining", "Spa"],
// //       image: IMAGES.swissAlps || "img/4.jpeg",
// //       tag: "Winter Special"
// //     },
// //     {
// //       title: "Dubai Royal Experience",
// //       days: "5 Days / 4 Nights",
// //       price: "$9,800",
// //       category: "luxury",
// //       exclusive: false,
// //       rating: 4.6,
// //       reviews: 218,
// //       includes: ["Burj Khalifa Suite", "Desert Safari", "Private Shopping", "Luxury Car", "Spa"],
// //       image: IMAGES.dubaiLuxury || "img/6.jpeg"
// //     },
// //     {
// //       title: "Bali Spiritual Retreat",
// //       days: "10 Days / 9 Nights",
// //       price: "$8,500",
// //       category: "wellness",
// //       exclusive: false,
// //       rating: 4.8,
// //       reviews: 173,
// //       includes: ["Private Villa", "Yoga Sessions", "Healing Treatments", "Organic Meals", "Temple Tours"],
// //       image: IMAGES.baliRetreat || "img/3.jpeg",
// //       tag: "Wellness"
// //     },
// //     {
// //       title: "Safari Luxury Adventure",
// //       days: "9 Days / 8 Nights",
// //       price: "$14,200",
// //       category: "adventure",
// //       exclusive: true,
// //       rating: 4.9,
// //       reviews: 134,
// //       includes: ["Private Game Drives", "Luxury Tents", "Expert Guide", "Bush Dining", "Spa"],
// //       image: IMAGES.safariLuxury || "img/5.jpeg",
// //       tag: "Adventure"
// //     }
// //   ];

// //   const categories = [
// //     { id: "all", name: "All Packages", icon: "🌍" },
// //     { id: "luxury", name: "Luxury Escapes", icon: "⭐" },
// //     { id: "adventure", name: "Adventure", icon: "⛰️" },
// //     { id: "wellness", name: "Wellness", icon: "🧘" },
// //     { id: "romantic", name: "Romantic", icon: "💖" }
// //   ];

// //   const filteredPackages =
// //     selectedCategory === "all"
// //       ? enhancedPackages
// //       : enhancedPackages.filter(p => p.category === selectedCategory);

// //   return (
// //     <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
// //       {/* Hero Section */}
// //       <section
// //         className="relative py-24 overflow-hidden bg-cover bg-center bg-no-repeat"
// //         style={{ backgroundImage: "url('img/hero7.jpeg')" }}
// //       >
// //         <div className="absolute inset-0 bg-black/20"></div>
// //         <div className="relative max-w-7xl mx-auto px-4 text-center text-white">
// //           <h1 className="text-4xl md:text-6xl font-bold mb-6 font-playfair">
// //             Luxury <span className="text-blue-500">Packages</span>
// //           </h1>
// //           <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto font-light">
// //             Curated experiences that redefine luxury travel with unparalleled service and exclusivity
// //           </p>
// //           <div className="flex justify-center gap-4 flex-wrap">
// //             <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-center w-40">
// //               <div className="text-2xl font-bold text-blue-500">
// //                 <CountUp end={50} duration={2} />+
// //               </div>
// //               <div className="text-sm">Exclusive Packages</div>
// //             </div>
// //             <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-center w-40">
// //               <div className="text-2xl font-bold text-pink-400">
// //                 <CountUp end={98} duration={2} />%
// //               </div>
// //               <div className="text-sm">Satisfaction Rate</div>
// //             </div>
// //             <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-center w-40">
// //               <div className="text-2xl font-bold text-purple-900">
// //                 <CountUp end={24} duration={2} />/7
// //               </div>
// //               <div className="text-sm">Concierge Service</div>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Category Filter */}
// //       <section className="py-12 bg-white border-b">
// //         <div className="max-w-7xl mx-auto px-4 text-center mb-8">
// //           <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-playfair">
// //             Explore by <span className="text-gold-600">Experience</span>
// //           </h2>
// //           <p className="text-gray-600 max-w-2xl mx-auto">
// //             Discover our handcrafted packages designed for the most discerning travelers
// //           </p>
// //         </div>
// //         <div className="flex flex-wrap justify-center gap-4 mb-8">
// //           {categories.map(category => (
// //             <button
// //               key={category.id}
// //               onClick={() => setSelectedCategory(category.id)}
// //               className={`flex items-center gap-3 px-6 py-4 rounded-2xl transition-all duration-300 transform hover:scale-105 ${
// //                 selectedCategory === category.id
// //                   ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-2xl"
// //                   : "bg-white text-gray-700 border border-gray-200 hover:border-blue-400 shadow-lg hover:shadow-xl"
// //               }`}
// //             >
// //               <span className="text-2xl">{category.icon}</span>
// //               <span className="font-semibold text-lg">{category.name}</span>
// //             </button>
// //           ))}
// //         </div>
// //       </section>

// //       {/* Packages Grid */}
// //       <section className="py-16 bg-gray-50">
// //         <div className="max-w-7xl mx-auto px-4">
// //           <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
// //             {filteredPackages.map((pkg, index) => (
// //               <div
// //                 key={index}
// //                 className={`group relative rounded-2xl overflow-hidden shadow-xl bg-white transform transition-all duration-500 hover:scale-105 hover:shadow-2xl ${
// //                   selectedPackage?.title === pkg.title ? "ring-4 ring-blue-400" : ""
// //                 }`}
// //               >
// //                 {/* Badges */}
// //                 <div className="absolute top-4 left-4 z-20 flex flex-wrap gap-2">
// //                   {pkg.exclusive && (
// //                     <span className="bg-gradient-to-r from-gold-400 to-gold-600 text-black px-3 py-2 rounded-full text-sm font-bold shadow-lg">
// //                       ⭐ Exclusive
// //                     </span>
// //                   )}
// //                   {pkg.tag && (
// //                     <span className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-3 py-2 rounded-full text-sm font-bold shadow-lg">
// //                       {pkg.tag}
// //                     </span>
// //                   )}
// //                 </div>

// //                 {/* Image */}
// //                 <div className="relative h-72 overflow-hidden">
// //                   <img
// //                     src={pkg.image}
// //                     alt={pkg.title}
// //                     className="w-full h-full object-cover transform transition duration-700 group-hover:scale-110"
// //                   />
// //                   <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent"></div>
// //                   <div className="absolute bottom-3 left-3 text-white">
// //                     <div className="flex items-center gap-1">
// //                       <span className="text-gold-400 text-lg">⭐</span>
// //                       <span className="font-bold text-lg">{pkg.rating}</span>
// //                     </div>
// //                     <span className="text-white/80 text-sm">({pkg.reviews} reviews)</span>
// //                   </div>
// //                 </div>

// //                 {/* Content */}
// //                 <div className="p-4">
// //                   <div className="flex justify-between items-start mb-2">
// //                     <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
// //                       {pkg.title}
// //                     </h3>
// //                     <span className="text-sm text-white bg-blue-500 px-2 py-1 rounded-full">
// //                       {pkg.days}
// //                     </span>
// //                   </div>
// //                   <div className="mb-3">
// //                     <span className="text-2xl font-bold text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">
// //                       {pkg.price}
// //                     </span>
// //                     <span className="text-gray-500 ml-1 text-sm">per person</span>
// //                   </div>

// //                   <div className="mb-4">
// //                     <h4 className="font-semibold text-gray-700 mb-2">Includes:</h4>
// //                     <div className="grid grid-cols-2 gap-2">
// //                       {pkg.includes.slice(0, 4).map((item, idx) => (
// //                         <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
// //                           <span className="w-2 h-2 bg-green-500 rounded-full"></span>
// //                           <span>{item}</span>
// //                         </div>
// //                       ))}
// //                     </div>
// //                   </div>

// //                   <div className="flex gap-3">
// //                     <button
// //                       onClick={() => navigate("/booking")}
// //                       className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-2 rounded-xl font-bold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow"
// //                     >
// //                       Book Now
// //                     </button>
// //                     <button
// //                       onClick={() => {
// //                         setSelectedPackage(pkg);
// //                         navigate("/DestinationDetails", { state: { destination: pkg } });
// //                       }}
// //                       className="px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:border-blue-400 hover:text-blue-600 transition-all duration-300"
// //                     >
// //                       Details
// //                     </button>
// //                   </div>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>
// //     </div>
// //   );
// // }



import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import IMAGES from "../Config/Images";
import CountUp from "react-countup";

export default function Packages() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedPackage, setSelectedPackage] = useState(null);

  // Enhanced packages data with multiple packages per destination
  const enhancedPackages = [
    // Maldives Packages
    {
      id: 1,
      title: "Maldives Overwater Paradise",
      destination: "Maldives",
      days: "7 Days / 6 Nights",
      price: "$8,500",
      originalPrice: "$10,000",
      category: "luxury",
      exclusive: true,
      rating: 4.9,
      reviews: 284,
      includes: ["Overwater Villa", "Private Pool", "All Meals Included", "Snorkeling Gear", "Spa Treatments", "Sunset Cruise", "Airport Transfers"],
      image: "/img/1.jpeg",
      tag: "Most Popular",
      description: "Experience ultimate luxury in our premium overwater villa with private pool and personalized butler service.",
      highlights: ["Private infinity pool", "Underwater restaurant access", "Personal butler", "Couples massage"],
      itinerary: [
        { day: "Day 1", activity: "Arrival & Welcome", description: "Private speedboat transfer to resort, welcome drink, villa check-in" },
        { day: "Day 2", activity: "Marine Exploration", description: "Guided snorkeling tour, coral reef discovery, marine life encounter" },
        { day: "Day 3", activity: "Luxury Relaxation", description: "Private spa day, couples massage, infinity pool relaxation" },
        { day: "Day 4", activity: "Island Hopping", description: "Visit local islands, cultural experience, traditional lunch" },
        { day: "Day 5", activity: "Romantic Dinner", description: "Private beach dinner, personalized menu, champagne toast" },
        { day: "Day 6", activity: "Water Sports", description: "Jet skiing, paddle boarding, kayaking adventures" },
        { day: "Day 7", activity: "Departure", description: "Final breakfast, souvenir shopping, airport transfer" }
      ]
    },
    {
      id: 2,
      title: "Switzerland Family Escape",
      destination: "Switzerland",
      days: "8 Days / 7 Nights",
      price: "$12,000",
      originalPrice: "$14,000",
      category: "family",
      exclusive: true,
      rating: 4.7,
      reviews: 156,
      includes: ["Beach Villa", "Family Activities", "Kids Club", "All Meals", "Water Sports", "Island Tours", "Family Photos"],
      image: "/img/2.jpeg",
      tag: "Family Favorite",
      description: "Perfect family vacation with dedicated kids activities and spacious beachfront accommodation.",
      highlights: ["Kids adventure club", "Family water sports", "Childcare services", "Family-sized villa"],
      itinerary: [
        { day: "Day 1", activity: "Family Arrival", description: "Welcome ceremony, kids welcome pack, villa orientation" },
        { day: "Day 2", activity: "Marine Discovery", description: "Glass bottom boat tour, kids snorkeling lesson, marine education" },
        { day: "Day 3", activity: "Island Adventure", description: "Treasure hunt, sandcastle building, local culture tour" },
        { day: "Day 4", activity: "Water Fun", description: "Water sports day, paddle boarding, kayaking, swimming" },
        { day: "Day 5", activity: "Family Relaxation", description: "Beach games, family spa time, movie night" },
        { day: "Day 6", activity: "Dolphin Watching", description: "Sunset dolphin cruise, photography session, special dinner" },
        { day: "Day 7", activity: "Adventure Day", description: "Jet skiing, banana boat rides, final celebrations" },
        { day: "Day 8", activity: "Departure", description: "Breakfast, souvenir shopping, airport transfer" }
      ]
    },

    // Switzerland Packages
    {
      id: 3,
      title: "Bali",
      destination: "Indonesia",
      days: "7 Days / 6 Nights",
      price: "$12,500",
      originalPrice: "$15,000",
      category: "mountain",
      exclusive: true,
      rating: 4.8,
      reviews: 218,
      includes: ["Private Chalet", "Ski Pass", "Private Chef", "Spa Access", "Mountain Guides", "Luxury Transport", "All Meals"],
      image: "/img/3.jpeg",
      tag: "Winter Wonderland",
      description: "Exclusive mountain retreat with private chalet, ski-in/ski-out access, and personal services.",
      highlights: ["Private ski instructor", "Mountain spa", "Gourmet dining", "Panoramic views"],
      itinerary: [
        { day: "Day 1", activity: "Alpine Arrival", description: "Scenic train transfer, chalet check-in, welcome dinner" },
        { day: "Day 2", activity: "Mountain Exploration", description: "Ski lessons, mountain touring, alpine lunch" },
        { day: "Day 3", activity: "Adventure Day", description: "Helicopter tour, glacier walking, fondue dinner" },
        { day: "Day 4", activity: "Luxury Relaxation", description: "Private spa day, mountain yoga, gourmet dining" },
        { day: "Day 5", activity: "Cultural Experience", description: "Village tour, cheese tasting, local traditions" },
        { day: "Day 6", activity: "Mountain Sports", description: "Snowshoeing, ice skating, winter activities" },
        { day: "Day 7", activity: "Departure", description: "Final breakfast, souvenir shopping, airport transfer" }
      ]
    },
    {
      id: 4,
      title: "kashmir",
      destination: "Switzerland",
      days: "10 Days / 9 Nights",
      price: "$15,800",
      originalPrice: "$18,500",
      category: "cultural",
      exclusive: true,
      rating: 4.7,
      reviews: 134,
      includes: ["Luxury Hotels", "Private Guide", "All Transfers", "Boat Cruises", "Museum Passes", "Fine Dining", "Spa Access"],
      image: "/img/4.jpeg",
      tag: "Grand Tour",
      description: "Comprehensive Swiss experience covering majestic lakes, historic cities, and alpine landscapes.",
      highlights: ["Lake Geneva cruise", "Lucerne exploration", "Bern old town", "Jungfrau journey"],
      itinerary: [
        { day: "Day 1-2", activity: "Zurich Arrival", description: "City tour, luxury shopping, fine dining experience" },
        { day: "Day 3-4", activity: "Lucerne & Lake", description: "Chapel Bridge, mountain railways, boat cruise" },
        { day: "Day 5-6", activity: "Interlaken Adventure", description: "Jungfrau region, adventure sports, mountain views" },
        { day: "Day 7-8", activity: "Geneva Luxury", description: "Lake Geneva, luxury shopping, international dining" },
        { day: "Day 9-10", activity: "Bern & Departure", description: "Old town exploration, final experiences, departure" }
      ]
    },

    // Paris Packages
    {
      id: 5,
      title: "Paris Romantic Getaway",
      destination: "Paris",
      days: "5 Days / 4 Nights",
      price: "$4,800",
      originalPrice: "$5,800",
      category: "romantic",
      exclusive: true,
      rating: 4.9,
      reviews: 267,
      includes: ["Boutique Hotel", "Eiffel Tower Access", "Seine Cruise", "Gourmet Dining", "Museum Pass", "Private Guide", "Luxury Transport"],
      image: "/img/5.jpeg",
      tag: "City of Love",
      description: "Ultimate romantic Paris experience with iconic landmarks and intimate moments.",
      highlights: ["Eiffel Tower dinner", "Seine river cruise", "Montmartre exploration", "Gourmet cuisine"],
      itinerary: [
        { day: "Day 1", activity: "Paris Arrival", description: "Hotel check-in, Eiffel Tower visit, romantic dinner" },
        { day: "Day 2", activity: "Art & Culture", description: "Louvre Museum, Orsay Museum, Latin Quarter exploration" },
        { day: "Day 3", activity: "Romantic Paris", description: "Seine cruise, Notre Dame, Montmartre artists" },
        { day: "Day 4", activity: "Luxury Shopping", description: "Champs-Élysées, luxury boutiques, gourmet dining" },
        { day: "Day 5", activity: "Departure", description: "Final Parisian breakfast, souvenir shopping, airport transfer" }
      ]
    },
    {
      id: 6,
      title: "Dubai Luxury Shopping Experience",
      destination: "Dubai",
      days: "4 Days / 3 Nights",
      price: "$6,200",
      originalPrice: "$7,500",
      category: "luxury",
      exclusive: true,
      rating: 4.6,
      reviews: 189,
      includes: ["Designer Hotel", "Personal Shopper", "VIP Boutique Access", "Fashion Shows", "Fine Dining", "Luxury Transport", "Shopping Concierge"],
      image: "/img/6.jpeg",
      tag: "Luxury Shopping",
      description: "Exclusive shopping experience in the fashion capital with personal stylist and VIP access.",
      highlights: ["Personal shopper", "VIP boutique access", "Fashion district tour", "Haute couture experience"],
      itinerary: [
        { day: "Day 1", activity: "Arrival & Orientation", description: "Hotel check-in, fashion district tour, welcome dinner" },
        { day: "Day 2", activity: "Luxury Shopping Day", description: "Champs-Élysées boutiques, personal styling session, VIP shopping" },
        { day: "Day 3", activity: "Haute Couture Experience", description: "Designer ateliers, fashion museum, exclusive showroom visits" },
        { day: "Day 4", activity: "Departure", description: "Final shopping, personal packing service, airport transfer" }
      ]
    },

    // Bali Packages
    {
      id: 7,
      title: "Bali Spiritual Retreat",
      destination: "Bali",
      days: "8 Days / 7 Nights",
      price: "$3,200",
      originalPrice: "$4,000",
      category: "wellness",
      exclusive: true,
      rating: 4.8,
      reviews: 189,
      includes: ["Private Villa", "Daily Yoga", "Spa Treatments", "Traditional Healing", "Organic Meals", "Temple Tours", "Cultural Experiences"],
      image: "/img/luxury2.jpeg",
      tag: "Wellness Escape",
      description: "Transformative wellness journey combining ancient Balinese healing with modern luxury.",
      highlights: ["Daily yoga sessions", "Traditional healing", "Rice field meditation", "Cultural immersion"],
      itinerary: [
        { day: "Day 1", activity: "Arrival & Settling", description: "Villa check-in, wellness consultation, relaxation" },
        { day: "Day 2", activity: "Yoga & Meditation", description: "Sunrise yoga, meditation session, spa treatment" },
        { day: "Day 3", activity: "Cultural Immersion", description: "Temple visits, traditional ceremonies, local crafts" },
        { day: "Day 4", activity: "Nature Connection", description: "Rice field walk, waterfall visit, natural healing" },
        { day: "Day 5", activity: "Wellness Deep Dive", description: "Advanced yoga, healing sessions, organic cuisine" },
        { day: "Day 6", activity: "Adventure & Balance", description: "Beach activities, sunset meditation, cultural show" },
        { day: "Day 7", activity: "Integration", description: "Personal practice, farewell ceremony, reflection" },
        { day: "Day 8", activity: "Departure", description: "Final breakfast, wellness pack, airport transfer" }
      ]
    },

    // Dubai Packages
    {
      id: 8,
      title: "Dubai Ultimate Luxury",
      destination: "Dubai",
      days: "6 Days / 5 Nights",
      price: "$7,500",
      originalPrice: "$9,000",
      category: "luxury",
      exclusive: true,
      rating: 4.7,
      reviews: 223,
      includes: ["Burj Khalifa Suite", "Desert Safari", "Private Yacht", "Luxury Shopping", "Fine Dining", "Spa Treatments", "Personal Driver"],
      image: "/img/luxury1.jpeg",
      tag: "Urban Luxury",
      description: "Epitome of modern luxury with world-class accommodations and exclusive experiences.",
      highlights: ["Burj Khalifa access", "Private desert camp", "Yacht cruise", "Gold souk shopping"],
      itinerary: [
        { day: "Day 1", activity: "Dubai Arrival", description: "Luxury hotel check-in, city orientation, fine dining" },
        { day: "Day 2", activity: "Modern Marvels", description: "Burj Khalifa, Dubai Mall, fountain show, luxury shopping" },
        { day: "Day 3", activity: "Desert Adventure", description: "Private desert safari, camel riding, traditional dinner" },
        { day: "Day 4", activity: "Marine Luxury", description: "Private yacht cruise, water sports, beach club access" },
        { day: "Day 5", activity: "Cultural & Modern", description: "Old Dubai, gold souk, modern architecture tour" },
        { day: "Day 6", activity: "Departure", description: "Final luxury experience, shopping, airport transfer" }
      ]
    },

    // Santorini Packages
    {
      id: 9,
      title: "Santorini Luxury Escape",
      destination: "Santorini",
      days: "6 Days / 5 Nights",
      price: "$5,800",
      originalPrice: "$7,200",
      category: "luxury",
      exclusive: true,
      rating: 4.9,
      reviews: 198,
      includes: ["Cliffside Villa", "Private Pool", "Wine Tasting", "Boat Tours", "Gourmet Dining", "Spa Access", "Photography Session"],
      image: "/img/luxury3.jpeg",
      tag: "Island Paradise",
      description: "Breathtaking Santorini experience with stunning caldera views and Greek hospitality.",
      highlights: ["Caldera views", "Sunset watching", "Wine tasting", "Volcanic beaches"],
      itinerary: [
        { day: "Day 1", activity: "Island Arrival", description: "Villa check-in, caldera orientation, sunset dinner" },
        { day: "Day 2", activity: "Exploration Day", description: "Oia village, blue domes, photography spots, local cuisine" },
        { day: "Day 3", activity: "Wine & Culture", description: "Winery tour, traditional villages, museum visits" },
        { day: "Day 4", activity: "Marine Adventure", description: "Boat tour, volcanic springs, red beach, swimming" },
        { day: "Day 5", activity: "Luxury Relaxation", description: "Private pool day, spa treatments, gourmet dining" },
        { day: "Day 6", activity: "Departure", description: "Final Greek breakfast, souvenir shopping, airport transfer" }
      ]
    }
  ];

  const categories = [
    { id: "all", name: "All Packages", icon: "🌍" },
    { id: "luxury", name: "Luxury Escapes", icon: "⭐" },
    { id: "mountain", name: "Mountain", icon: "⛰️" },
    { id: "wellness", name: "Wellness", icon: "🧘" },
    { id: "romantic", name: "Romantic", icon: "💖" },
    { id: "family", name: "Family", icon: "👨‍👩‍👧‍👦" },
    { id: "cultural", name: "Cultural", icon: "🎭" }
  ];

  const filteredPackages = selectedCategory === "all" 
    ? enhancedPackages 
    : enhancedPackages.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section
        className="relative py-20 md:py-24 overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/img/hero7.jpeg')" }}
      >
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute top-0 right-0 w-64 h-64 md:w-96 md:h-96 bg-white/10 rounded-full -translate-y-32 md:-translate-y-48 translate-x-32 md:translate-x-48"></div>
        <div className="absolute bottom-0 left-0 w-56 h-56 md:w-80 md:h-80 bg-white/10 rounded-full translate-y-28 md:translate-y-40 -translate-x-28 md:-translate-x-40"></div>

        <div className="relative max-w-7xl mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-playfair">
            Luxury <span className="text-blue-500">Packages</span>
          </h1>

          <p className="text-lg md:text-xl lg:text-2xl mb-8 max-w-3xl mx-auto font-light">
            Curated experiences that redefine luxury travel with unparalleled service and exclusivity
          </p>

          <div className="flex justify-center gap-3 md:gap-4 flex-wrap">
            <div className="bg-white/20 backdrop-blur-sm rounded-xl md:rounded-2xl p-4 md:p-6 text-center w-32 md:w-40">
              <div className="text-xl md:text-2xl font-bold text-blue-300">
                <CountUp end={50} duration={2} />+
              </div>
              <div className="text-xs md:text-sm">Exclusive Packages</div>
            </div>

            <div className="bg-white/20 backdrop-blur-sm rounded-xl md:rounded-2xl p-4 md:p-6 text-center w-32 md:w-40">
              <div className="text-xl md:text-2xl font-bold text-pink-300">
                <CountUp end={98} duration={2} />%
              </div>
              <div className="text-xs md:text-sm">Satisfaction Rate</div>
            </div>

            <div className="bg-white/20 backdrop-blur-sm rounded-xl md:rounded-2xl p-4 md:p-6 text-center w-32 md:w-40">
              <div className="text-xl md:text-2xl font-bold text-purple-300">
                <CountUp end={24} duration={2} />/7
              </div>
              <div className="text-xs md:text-sm">Concierge Service</div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-playfair">
              Explore by <span className="text-blue-600">Experience</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover our handcrafted packages designed for the most discerning travelers
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-8">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-4 py-3 md:px-5 md:py-3 rounded-xl md:rounded-2xl transition-all duration-300 transform hover:scale-105 text-sm md:text-base ${
                  selectedCategory === category.id
                    ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-2xl"
                    : "bg-white text-gray-700 border border-gray-200 hover:border-blue-400 shadow-lg hover:shadow-xl"
                }`}
              >
                <span className="text-lg md:text-xl">{category.icon}</span>
                <span className="font-semibold">{category.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-7xl max-auto px-4">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-gray-800 font-playfair">
              Featured <span className="text-blue-500">Packages</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              Handpicked luxury experiences tailored for unforgettable memories
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
            {filteredPackages.map((pkg, index) => (
              <div
                key={pkg.id}
                className="group relative rounded-xl md:rounded-2xl overflow-hidden shadow-lg md:shadow-xl bg-white transform transition-all duration-500 hover:shadow-2xl"
              >
                {/* Premium Badges */}
                <div className="absolute top-3 left-3 md:top-4 md:left-4 z-20 flex flex-wrap gap-2">
                  {pkg.exclusive && (
                    <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black px-2 py-1 md:px-3 md:py-2 rounded-full text-xs md:text-sm font-bold shadow-lg">
                      ⭐ Exclusive
                    </span>
                  )}
                  {pkg.tag && (
                    <span className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-2 py-1 md:px-3 md:py-2 rounded-full text-xs md:text-sm font-bold shadow-lg">
                      {pkg.tag}
                    </span>
                  )}
                </div>

                {/* Package Image */}
                <div className="relative h-56 md:h-64 lg:h-72 overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-full object-cover transform transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent"></div>
                  <div className="absolute bottom-3 left-3 md:bottom-4 md:left-4 text-white">
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-400 text-sm md:text-base">⭐</span>
                      <span className="font-bold text-sm md:text-base">{pkg.rating}</span>
                    </div>
                    <span className="text-white/80 text-xs md:text-sm">({pkg.reviews} reviews)</span>
                  </div>
                  <div className="absolute top-3 right-3 md:top-4 md:right-4">
                    <span className="bg-white/90 text-gray-800 px-2 py-1 rounded-full text-xs font-semibold">
                      {pkg.destination}
                    </span>
                  </div>
                </div>

                {/* Package Content */}
                <div className="p-4 md:p-5 lg:p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg md:text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors line-clamp-2">
                      {pkg.title}
                    </h3>
                    <span className="text-xs md:text-sm text-white bg-blue-500 px-2 py-1 rounded-full ml-2 flex-shrink-0">
                      {pkg.days}
                    </span>
                  </div>

                  <div className="mb-3">
                    <span className="text-xl md:text-2xl font-bold text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">
                      {pkg.price}
                    </span>
                    <span className="text-gray-500 text-sm ml-1 line-through">{pkg.originalPrice}</span>
                    <span className="text-gray-500 ml-1 text-xs md:text-sm">per person</span>
                  </div>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {pkg.description}
                  </p>

                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-700 text-sm mb-2">Highlights:</h4>
                    <div className="flex flex-wrap gap-1">
                      {pkg.highlights.slice(0, 3).map((item, idx) => (
                        <span key={idx} className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">
                          {item}
                        </span>
                      ))}
                      {pkg.highlights.length > 3 && (
                        <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">
                          +{pkg.highlights.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-2 md:gap-3">
                    <button
                      onClick={() => navigate("/booking", { state: { package: pkg } })}
                      className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-2 md:py-3 rounded-lg font-semibold text-sm hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow"
                    >
                      Book Now
                    </button>
                    <button
                      onClick={() => setSelectedPackage(pkg)}
                      className="px-3 md:px-4 py-2 md:py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold text-sm hover:border-blue-400 hover:text-blue-600 transition-all duration-300"
                    >
                      Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredPackages.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🏝️</div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No packages found</h3>
              <p className="text-gray-500">Try selecting a different category to see more options.</p>
            </div>
          )}
        </div>
      </section>

      {/* Package Details Modal */}
      {selectedPackage && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-4 md:p-6">
              <div className="flex justify-between items-start mb-4 md:mb-6">
                <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-800 pr-4">{selectedPackage.title}</h2>
                <button
                  onClick={() => setSelectedPackage(null)}
                  className="text-gray-500 hover:text-gray-700 text-2xl md:text-3xl flex-shrink-0"
                >
                  ×
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-4 md:gap-6">
                <div>
                  <img
                    src={selectedPackage.image}
                    alt={selectedPackage.title}
                    className="w-full h-48 md:h-64 object-cover rounded-xl mb-4"
                  />
                  
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-2 text-lg">Package Includes:</h3>
                      <ul className="space-y-2">
                        {selectedPackage.includes.map((item, index) => (
                          <li key={index} className="flex items-center gap-2">
                            <span className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0"></span>
                            <span className="text-gray-700 text-sm md:text-base">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-semibold text-gray-800 mb-2 text-lg">Destination Highlights:</h3>
                      <div className="flex flex-wrap gap-2">
                        {selectedPackage.highlights.map((highlight, index) => (
                          <span key={index} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs md:text-sm">
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="bg-blue-50 rounded-xl p-4 mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xl md:text-2xl font-bold text-blue-600">{selectedPackage.price}</span>
                      <span className="text-gray-500 line-through text-sm md:text-base">{selectedPackage.originalPrice}</span>
                    </div>
                    <div className="text-gray-600 text-sm md:text-base">{selectedPackage.days}</div>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-yellow-400">⭐</span>
                      <span className="font-semibold">{selectedPackage.rating}</span>
                      <span className="text-gray-500 text-sm">({selectedPackage.reviews} reviews)</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h3 className="font-semibold text-gray-800 mb-2 text-lg">Itinerary Overview:</h3>
                    <div className="space-y-3 max-h-60 overflow-y-auto">
                      {selectedPackage.itinerary.map((day, index) => (
                        <div key={index} className="flex gap-3 p-3 bg-gray-50 rounded-lg">
                          <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 bg-blue-500 text-white rounded-lg flex items-center justify-center font-bold text-xs md:text-sm">
                            {day.day}
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-800 text-sm md:text-base">{day.activity}</h4>
                            <p className="text-gray-600 text-xs md:text-sm mt-1">{day.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      navigate("/booking", { state: { package: selectedPackage } });
                      setSelectedPackage(null);
                    }}
                    className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 md:py-4 rounded-lg font-bold text-base md:text-lg hover:scale-105 transition-transform shadow-lg"
                  >
                    Book This Package
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Luxury Features Section */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-gray-800 font-playfair">
              Why Choose Our <span className="text-blue-600">Luxury Packages</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              Experience travel perfected with our exclusive amenities and personalized service
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              { icon: "🎯", title: "Tailored Experiences", description: "Every package is customized to your preferences with personal concierge service" },
              { icon: "⭐", title: "Exclusive Access", description: "VIP treatment at top attractions, private tours, and members-only venues" },
              { icon: "🛎️", title: "24/7 Support", description: "Round-the-clock dedicated support team for seamless travel experience" },
              { icon: "🏨", title: "Luxury Accommodations", description: "5-star hotels, private villas, and exclusive resorts worldwide" },
              { icon: "🍽️", title: "Gourmet Dining", description: "Michelin-star restaurants and private chef experiences included" },
              { icon: "🚗", title: "Private Transport", description: "Luxury vehicles with professional drivers for all transfers" }
            ].map((feature, index) => (
              <div key={index} className="text-center p-4 md:p-6 group hover:transform hover:scale-105 transition-all duration-300">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:rotate-12 transition-transform duration-300">
                  <span className="text-2xl md:text-3xl">{feature.icon}</span>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-2 md:mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm md:text-base">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12 md:py-16 bg-blue-500 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8 md:mb-12">
            <h3 className="text-2xl md:text-3xl font-bold mb-4 font-playfair">
              What Our <span className="text-blue-900">Guests</span> Say
            </h3>
            <p className="text-gray-200 max-w-2xl mx-auto text-base md:text-lg">
              Discover why luxury travelers choose us for their most memorable experiences
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              { name: "Sarah Johnson", location: "New York", text: "The Maldives package exceeded all expectations. Every detail was perfect!", rating: 5 },
              { name: "Michael Chen", location: "Singapore", text: "Professional service from start to finish. The Swiss Alps experience was magical.", rating: 5 },
              { name: "Emma Rodriguez", location: "London", text: "Worth every penny. The attention to detail and personalized service was incredible.", rating: 5 }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white backdrop-blur-sm rounded-xl md:rounded-2xl p-4 md:p-6">
                <div className="flex items-center gap-1 mb-3 md:mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-300 text-base md:text-lg">⭐</span>
                  ))}
                </div>
                <p className="text-black  mb-3 md:mb-4 italic text-sm md:text-base">"{testimonial.text}"</p>
                <div>
                  <div className=" text-black font-semibold text-base md:text-lg">{testimonial.name}</div>
                  <div className="text-black text-sm md:text-base">{testimonial.location}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

   
    </div>
  );
}