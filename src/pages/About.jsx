


import React from "react";
import { useNavigate } from "react-router-dom";
import IMAGES from "../Config/Images";
import CountUp from "react-countup";
export default function About() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
     <section
  className="relative py-24 overflow-hidden bg-cover bg-center bg-no-repeat"
  style={{ backgroundImage: "url('img/1.jpeg')" }}
>
  {/* Gradient + dark overlay */}
  <div className="absolute inset-0 "></div>

  {/* Decorative blurred circles */}
  <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-48 translate-x-48"></div>
  <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/10 rounded-full translate-y-40 -translate-x-40"></div>

  {/* Main Content */}
  <div className="relative max-w-6xl mx-auto px-4 text-center text-white">
    <h1 className="text-5xl md:text-7xl font-bold mb-6 font-playfair">
      Our <span className="text-blue-500">Story</span>
    </h1>
    <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto font-light">
      Crafting extraordinary journeys for discerning travelers since 2010
    </p>

    {/* Stats */}
   <div className="flex justify-center gap-6 flex-wrap">
  <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-center w-48">
    <div className="text-2xl font-bold text-blue-500">
      <CountUp end={13} duration={2} />+
    </div>
    <div className="text-sm">Years of Excellence</div>
  </div>
  <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-center w-48">
    <div className="text-2xl font-bold text-blue-500">
      <CountUp end={50000} duration={2} separator="," />+
    </div>
    <div className="text-sm">Happy Travelers</div>
  </div>
  <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-center w-48">
    <div className="text-2xl font-bold text-blue-500">
      <CountUp end={120} duration={2} />+
    </div>
    <div className="text-sm">Countries Covered</div>
  </div>
</div>
  </div>
</section>


      {/* Introduction Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800 font-playfair">
                Redefining <span className="text-gold-600">Luxury Travel</span>
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                At Aurora Travels, we don't just plan trips—we craft bespoke experiences that 
                transcend ordinary travel. For over a decade, we've been the trusted curator 
                of unforgettable journeys for the world's most discerning travelers.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our philosophy is built on the belief that true luxury lies in the details: 
                personalized service, exclusive access, and moments that become cherished 
                memories for a lifetime.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => navigate("/contact")}
                  className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-bold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Begin Your Journey
                </button>
                <button 
                  onClick={() => navigate("/packages")}
                  className="px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-full font-bold hover:border-blue-500 hover:text-blue-600 transition-all duration-300"
                >
                  Explore Packages
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="img/luxury1.jpeg"
                alt="Luxury Travel Experience"
                className="rounded-2xl object-cover h-64 w-full shadow-2xl transform hover:scale-105 transition duration-500"
              />
              <img
                src="img/luxury2.jpeg"
                alt="Exclusive Destination"
                className="rounded-2xl object-cover h-64 w-full shadow-2xl transform hover:scale-105 transition duration-500 mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Mission */}
            <div className="bg-white rounded-3xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-500">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6">
                <span className="text-2xl text-white">🎯</span>
              </div>
              <h3 className="text-3xl font-bold mb-4 text-gray-800 font-playfair">Our Mission</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                To transform the art of travel by creating unparalleled luxury experiences 
                that exceed expectations and create lifelong memories. We are committed to 
                delivering exceptional service, exclusive access, and personalized attention 
                to every detail.
              </p>
              <ul className="space-y-3">
                {[
                  "Personalized itinerary planning",
                  "24/7 dedicated concierge service",
                  "Access to exclusive venues and experiences",
                  "Sustainable luxury travel practices"
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Vision */}
            <div className="bg-white rounded-3xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-500">
              <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                <span className="text-2xl text-white">🌟</span>
              </div>
              <h3 className="text-3xl font-bold mb-4 text-gray-800 font-playfair">Our Vision</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                To be the world's most trusted luxury travel curator, setting new standards 
                in personalized service and exclusive experiences while promoting sustainable 
                and responsible tourism practices globally.
              </p>
              <ul className="space-y-3">
                {[
                  "Global expansion with local expertise",
                  "Innovation in luxury travel experiences",
                  "Commitment to environmental sustainability",
                  "Building lifelong client relationships"
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-black font-playfair">
              Our <span className="text-blue-500">Values</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide every journey we create
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "💎",
                title: "Excellence",
                description: "Uncompromising quality in every detail, from accommodations to experiences"
              },
              {
                icon: "🤝",
                title: "Trust",
                description: "Building lasting relationships through transparency and reliability"
              },
              {
                icon: "🌍",
                title: "Sustainability",
                description: "Responsible travel that benefits local communities and preserves nature"
              },
              {
                icon: "✨",
                title: "Innovation",
                description: "Constantly evolving to offer unique and cutting-edge experiences"
              },
              {
                icon: "❤️",
                title: "Passion",
                description: "Genuine love for travel and creating unforgettable moments"
              },
              {
                icon: "🛡️",
                title: "Discretion",
                description: "Utmost privacy and confidentiality for our elite clientele"
              }
            ].map((value, index) => (
              <div key={index} className="group text-center p-8 bg-gray-50 rounded-3xl hover:bg-white hover:shadow-2xl transition-all duration-500 transform hover:scale-105">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:rotate-12 transition-transform duration-300">
                  <span className="text-2xl text-white">{value.icon}</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800 font-playfair">
              Meet <span className="text-blue-500"> Our Experts</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The passionate team behind your extraordinary journeys
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: "Sarah Mitchell",
                role: "Founder & CEO",
                experience: "15+ years in luxury travel",
                specialty: "European & Mediterranean",
                image: "img/JohnDoe.jpg"
              },
              {
                name: "James Rodriguez",
                role: "Head of Concierge",
                experience: "12+ years hospitality",
                specialty: "Asia & Middle East",
                image: "img/MarkSmith.jpeg"
              },
              {
                name: "Emma Thompson",
                role: "Travel Designer",
                experience: "10+ years curating experiences",
                specialty: "Africa & Safari",
                image: "img/SarahLee.jpeg"
              },
              {
                name: "Michael Chen",
                role: "Luxury Partnerships",
                experience: "8+ years in luxury brands",
                specialty: "Global Network",
                image: "img/Dummy.png"
              }
            ].map((member, index) => (
              <div key={index} className="group text-center bg-white rounded-3xl p-6 shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105">
                <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-white shadow-lg">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{member.name}</h3>
                <p className="text-blue-600 font-semibold mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm mb-2">{member.experience}</p>
                <p className="text-gray-500 text-sm">{member.specialty}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800 font-playfair">
              Awards<span className="text-blue-500"> & Recognition</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Celebrating excellence in luxury travel curation
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { award: "World Travel Awards", year: "2025", category: "Luxury Travel Designer" },
              { award: "Luxury Travel Guide", year: "2024", category: "Best Service Excellence" },
              { award: "Forbes Travel", year: "2023", category: "Top Luxury Curator" },
              { award: "Travel + Leisure", year: "2022", category: "World's Best Service" }
            ].map((award, index) => (
              <div key={index} className="text-center p-6 bg-gradient-to-br from-gray-50 to-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-gold-400 to-gold-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl text-white">🏆</span>
                </div>
                <h3 className="font-bold text-gray-800 mb-2">{award.award}</h3>
                <p className="text-gold-600 font-semibold mb-1">{award.year}</p>
                <p className="text-gray-600 text-sm">{award.category}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-500">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-playfair">
            Ready to Write <span className="text-gold-400">Your Story</span>?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Let us craft your next extraordinary journey with the attention to detail you deserve
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate("/contact")}
              className="px-8 py-4 bg-white text-blue-600 rounded-full font-bold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-2xl"
            >
              Start Planning
            </button>
            <button
              onClick={() => navigate("/packages")}
              className="px-8 py-4 border-2 border-white text-white rounded-full font-bold text-lg hover:bg-white hover:text-blue-600 transition-all duration-300"
            >
              View Collections
            </button>
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-20 bg-cyan-500 text-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold mb-4 font-playfair">
              Voices of <span className="text-gold-400">Excellence</span>
            </h3>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Hear from our discerning travelers about their extraordinary experiences
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 ">
            {[
              {
                name: "Alexander Vanderbilt",
                location: "New York",
                text: "Aurora Travels redefined luxury for us. Every detail was perfection.",
                rating: 5
              },
              {
                name: "Sophie Laurent",
                location: "Paris",
                text: "The attention to detail and personalized service is unparalleled.",
                rating: 5
              },
              {
                name: "Robert Kim",
                location: "Singapore",
                text: "They turned our dream vacation into a reality beyond expectations.",
                rating: 5
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white backdrop-blur-sm rounded-3xl p-8">
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-gold-400 text-xl">⭐</span>
                  ))}
                </div>
                <p className="text-black mb-6 text-lg italic">"{testimonial.text}"</p>
                <div>
                  <div className="font-semibold text-black text-xl">{testimonial.name}</div>
                  <div className="text-black">{testimonial.location}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}