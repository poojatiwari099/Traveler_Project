import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import CountUp from "react-countup";
import IMAGES from "../Config/Images";

export default function PackageDetails() {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedPackage, setSelectedPackage] = useState(null);

  // Current selected destination (from state)
  const destination = location.state?.destination;

  // If no destination is passed, redirect to destinations page
  useEffect(() => {
    if (!destination) {
      navigate("/destinations");
    }
  }, [destination, navigate]);

  // Country-specific packages data
  const countryPackages = {
    "maldives": [
      {
        id: 1,
        title: "Maldives Overwater Paradise",
        days: "7 Days / 6 Nights",
        price: "$8,500",
        originalPrice: "$10,000",
        category: "luxury",
        exclusive: true,
        rating: 4.9,
        reviews: 284,
        includes: ["Overwater Villa", "Private Pool", "All Meals Included", "Snorkeling Gear", "Spa Treatments", "Sunset Cruise", "Airport Transfers"],
        image: "/img/hero1.png",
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
        title: "Maldives Family Escape",
        days: "8 Days / 7 Nights",
        price: "$12,000",
        originalPrice: "$14,000",
        category: "family",
        exclusive: true,
        rating: 4.7,
        reviews: 156,
        includes: ["Beach Villa", "Family Activities", "Kids Club", "All Meals", "Water Sports", "Island Tours", "Family Photos"],
        image: "/img/hero2.jpeg",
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
      {
        id: 3,
        title: "Maldives Honeymoon Suite",
        days: "6 Days / 5 Nights",
        price: "$6,800",
        originalPrice: "$8,200",
        category: "romantic",
        exclusive: true,
        rating: 4.8,
        reviews: 192,
        includes: ["Sunset Villa", "Romantic Dinners", "Couples Spa", "Private Transfers", "Champagne", "Photography", "Special Surprises"],
        image: "/img/hero3.jpeg",
        tag: "Honeymoon Special",
        description: "Romantic getaway designed for couples with private experiences and intimate moments.",
        highlights: ["Private sunset dinners", "Couples spa treatments", "Romantic decorations", "Personalized surprises"],
        itinerary: [
          { day: "Day 1", activity: "Romantic Arrival", description: "Flower petal welcome, champagne, villa decoration" },
          { day: "Day 2", activity: "Island Romance", description: "Private beach picnic, couples massage, sunset viewing" },
          { day: "Day 3", activity: "Marine Romance", description: "Private snorkeling, underwater photography, romantic dinner" },
          { day: "Day 4", activity: "Luxury Relaxation", description: "Private pool day, spa treatments, intimate dining" },
          { day: "Day 5", activity: "Adventure & Romance", description: "Dolphin cruise, beach games, farewell dinner" },
          { day: "Day 6", activity: "Departure", description: "Final breakfast, souvenir photos, transfer" }
        ]
      }
    ],
    "switzerland": [
      {
        id: 1,
        title: "Swiss Alps Luxury Chalet",
        days: "7 Days / 6 Nights",
        price: "$12,500",
        originalPrice: "$15,000",
        category: "mountain",
        exclusive: true,
        rating: 4.8,
        reviews: 218,
        includes: ["Private Chalet", "Ski Pass", "Private Chef", "Spa Access", "Mountain Guides", "Luxury Transport", "All Meals"],
        image: "/img/hero4.jpeg",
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
        id: 2,
        title: "Swiss Lakes & Cities Tour",
        days: "10 Days / 9 Nights",
        price: "$15,800",
        originalPrice: "$18,500",
        category: "cultural",
        exclusive: true,
        rating: 4.7,
        reviews: 134,
        includes: ["Luxury Hotels", "Private Guide", "All Transfers", "Boat Cruises", "Museum Passes", "Fine Dining", "Spa Access"],
        image: "/img/hero5.jpeg",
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
      }
    ],
    "paris": [
      {
        id: 1,
        title: "Paris Romantic Getaway",
        days: "5 Days / 4 Nights",
        price: "$4,800",
        originalPrice: "$5,800",
        category: "romantic",
        exclusive: true,
        rating: 4.9,
        reviews: 267,
        includes: ["Boutique Hotel", "Eiffel Tower Access", "Seine Cruise", "Gourmet Dining", "Museum Pass", "Private Guide", "Luxury Transport"],
        image: "/img/hero6.jpeg",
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
      }
    ],
    "bali": [
      {
        id: 1,
        title: "Bali Spiritual Retreat",
        days: "8 Days / 7 Nights",
        price: "$3,200",
        originalPrice: "$4,000",
        category: "wellness",
        exclusive: true,
        rating: 4.8,
        reviews: 189,
        includes: ["Private Villa", "Daily Yoga", "Spa Treatments", "Traditional Healing", "Organic Meals", "Temple Tours", "Cultural Experiences"],
        image: "/img/bali1.jpeg",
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
      }
    ],
    "dubai": [
      {
        id: 1,
        title: "Dubai Ultimate Luxury",
        days: "6 Days / 5 Nights",
        price: "$7,500",
        originalPrice: "$9,000",
        category: "luxury",
        exclusive: true,
        rating: 4.7,
        reviews: 223,
        includes: ["Burj Khalifa Suite", "Desert Safari", "Private Yacht", "Luxury Shopping", "Fine Dining", "Spa Treatments", "Personal Driver"],
        image: "/img/dubai1.jpeg",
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
      }
    ],
    "santorini": [
      {
        id: 1,
        title: "Santorini Luxury Escape",
        days: "6 Days / 5 Nights",
        price: "$5,800",
        originalPrice: "$7,200",
        category: "luxury",
        exclusive: true,
        rating: 4.9,
        reviews: 198,
        includes: ["Cliffside Villa", "Private Pool", "Wine Tasting", "Boat Tours", "Gourmet Dining", "Spa Access", "Photography Session"],
        image: "/img/santorini1.jpeg",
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
    ]
  };

  // Get packages for current destination
  const currentPackages = countryPackages[destination?.id] || [];

  // Package details with comprehensive information
  const packageDetails = {
    overview: destination?.about || "Discover the beauty and luxury of this amazing destination with our curated experiences.",
    inclusions: [
      "Luxury accommodation",
      "Daily breakfast",
      "Airport transfers",
      "Professional guide",
      "All entrance fees",
      "Travel insurance",
      "24/7 support"
    ],
    exclusions: [
      "International flights",
      "Personal expenses",
      "Visa fees",
      "Optional activities",
      "Travel insurance upgrades"
    ]
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [destination]);

  if (!destination) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Destination Not Found</h2>
          <button
            onClick={() => navigate("/destinations")}
            className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600"
          >
            Back to Destinations
          </button>
        </div>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-gray-50 py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Hero Section */}
        <div className="relative rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl mb-8 md:mb-10">
          <img
            src={destination.img}
            alt={destination.name}
            className="w-full h-64 md:h-96 lg:h-[500px] object-cover brightness-90"
          />
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 text-white">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2">{destination.name}</h1>
            <p className="text-base md:text-lg max-w-xl">{destination.description}</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Destination Info */}
          <div className="lg:col-span-2">
            {/* About Section */}
            <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                About {destination.name}
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">{destination.about}</p>
              
              {/* Quick Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-xl md:text-2xl font-bold text-blue-600">{destination.rating}</div>
                  <div className="text-sm text-gray-600">Rating</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-xl md:text-2xl font-bold text-green-600">{destination.reviews}</div>
                  <div className="text-sm text-gray-600">Reviews</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-xl md:text-2xl font-bold text-purple-600">
                    {destination.duration.split('-')[0].trim()}
                  </div>
                  <div className="text-sm text-gray-600">Min Days</div>
                </div>
                <div className="text-center p-4 bg-yellow-50 rounded-lg">
                  <div className="text-xl md:text-2xl font-bold text-yellow-600">
                    {destination.price.split('-')[0].trim()}
                  </div>
                  <div className="text-sm text-gray-600">Starting Price</div>
                </div>
              </div>
            </div>

            {/* Packages Section */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
                Available Packages in {destination.name}
              </h2>
              
              <div className="space-y-6">
                {currentPackages.map((pkg) => (
                  <div key={pkg.id} className="border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-shadow">
                    <div className="flex flex-col lg:flex-row gap-6">
                      {/* Package Image */}
                      <div className="lg:w-1/3">
                        <img
                          src={pkg.image}
                          alt={pkg.title}
                          className="w-full h-48 object-cover rounded-xl"
                        />
                      </div>
                      
                      {/* Package Details */}
                      <div className="lg:w-2/3">
                        <div className="flex flex-wrap items-start justify-between mb-3">
                          <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">{pkg.title}</h3>
                          <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                            {pkg.tag}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-4 mb-3">
                          <div className="flex items-center gap-1">
                            <span className="text-yellow-400">⭐</span>
                            <span className="font-semibold">{pkg.rating}</span>
                            <span className="text-gray-500 text-sm">({pkg.reviews} reviews)</span>
                          </div>
                          <span className="text-gray-600">{pkg.days}</span>
                        </div>
                        
                        <p className="text-gray-600 mb-4">{pkg.description}</p>
                        
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <span className="text-2xl font-bold text-blue-600">{pkg.price}</span>
                            <span className="text-gray-500 line-through ml-2">{pkg.originalPrice}</span>
                          </div>
                          <button
                            onClick={() => setSelectedPackage(pkg)}
                            className="bg-blue-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-600 transition"
                          >
                            View Details
                          </button>
                        </div>
                        
                        <div className="flex flex-wrap gap-2">
                          {pkg.highlights.slice(0, 3).map((highlight, index) => (
                            <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                              {highlight}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Booking & Info */}
         <div className="space-y-6">
  {/* Quick Booking Card - Sticky on desktop only */}
  <div className="bg-white rounded-2xl shadow-xl p-6 lg:sticky lg:top-6">
    <h3 className="text-xl font-bold text-gray-800 mb-4">Quick Inquiry</h3>
    
    <div className="space-y-4 mb-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
        <input
          type="text"
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Enter your name"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
        <input
          type="email"
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Enter your email"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Travel Date</label>
        <input
          type="date"
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>
    </div>

    <button
      onClick={() => navigate("/contact", { state: { destination } })}
      className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-bold text-lg hover:scale-105 transition-transform shadow-lg mb-4"
    >
      Get Custom Quote
    </button>

    <div className="text-center text-sm text-gray-500">
      ⭐ {destination.rating} Rating from {destination.reviews} Reviews
    </div>
  </div>

  {/* Why Choose Section - Also sticky on desktop */}
  {/* <div className="bg-gradient-to-br from-blue-50 to-white sticky rounded-2xl shadow-md p-6 lg:sticky lg:top-[400px]">
    <h3 className="text-xl font-bold mb-4 text-center">Why Choose Us</h3>
    <div className="space-y-3">
      {[
        "✅ Best Price Guarantee",
        "✅ 24/7 Customer Support",
        "✅ Expert Local Guides",
        "✅ Flexible Cancellation",
        "✅ Luxury Accommodations",
        "✅ Personalized Service"
      ].map((feature, index) => (
        <div key={index} className="flex items-center gap-2 text-sm text-gray-700">
          {feature}
        </div>
      ))}
    </div>
  </div> */}
</div>
        </div>

        {/* Package Modal */}
        {selectedPackage && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-800">{selectedPackage.title}</h2>
                  <button
                    onClick={() => setSelectedPackage(null)}
                    className="text-gray-500 hover:text-gray-700 text-2xl"
                  >
                    ×
                  </button>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <img
                      src={selectedPackage.image}
                      alt={selectedPackage.title}
                      className="w-full h-64 object-cover rounded-xl mb-4"
                    />
                    
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-semibold text-gray-800 mb-2">Package Includes:</h3>
                        <ul className="space-y-2">
                          {selectedPackage.includes.map((item, index) => (
                            <li key={index} className="flex items-center gap-2">
                              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                              <span className="text-gray-700">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="bg-blue-50 rounded-xl p-4 mb-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-2xl font-bold text-blue-600">{selectedPackage.price}</span>
                        <span className="text-gray-500 line-through">{selectedPackage.originalPrice}</span>
                      </div>
                      <div className="text-gray-600">{selectedPackage.days}</div>
                    </div>

                    <div className="mb-4">
                      <h3 className="font-semibold text-gray-800 mb-2">Itinerary:</h3>
                      <div className="space-y-3">
                        {selectedPackage.itinerary.map((day, index) => (
                          <div key={index} className="flex gap-3 p-3 bg-gray-50 rounded-lg">
                            <div className="flex-shrink-0 w-12 h-12 bg-blue-500 text-white rounded-lg flex items-center justify-center font-bold text-sm">
                              {day.day}
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-800">{day.activity}</h4>
                              <p className="text-gray-600 text-sm mt-1">{day.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        navigate("/booking", { state: { destination, package: selectedPackage } });
                        setSelectedPackage(null);
                      }}
                      className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-bold text-lg hover:scale-105 transition-transform shadow-lg"
                    >
                      Book This Package
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <button
            onClick={() => navigate("/destinations")}
            className="flex-1 bg-gray-500 text-white py-4 rounded-xl font-bold text-lg hover:bg-gray-600 transition"
          >
            Explore More Destinations
          </button>
          <button
            onClick={() => navigate("/contact")}
            className="flex-1 border-2 border-blue-500 text-blue-500 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition"
          >
            Contact Our Experts
          </button>
        </div>
      </div>
    </section>
  );
}