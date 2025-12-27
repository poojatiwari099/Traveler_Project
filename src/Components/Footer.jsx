import React, { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    
    if (!email) {
      alert('Please enter your email address');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      alert('Please enter a valid email address');
      return;
    }

    setIsLoading(true);

    // Simulate API call - replace with your actual subscription service
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Here you would typically call your backend API
      console.log('Subscribing email:', email);
      
      setIsSubscribed(true);
      setEmail('');
      
      // Reset success message after 3 seconds
      setTimeout(() => {
        setIsSubscribed(false);
      }, 3000);
      
    } catch (error) {
      alert('Subscription failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return ( 
    <footer className="bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 border-t ">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <img src="img/TravelX.png" alt="Aurora Travels Logo" className='w-10 h-10 rounded-full object-cover'/>
          <div className="font-bold text-xl text-white mt-2">Aurora Travels</div>
          <div className="text-sm text-gray-300 mt-1">Bespoke luxury travel crafted with care.</div>
        </div>
        
        <div className="text-sm text-gray-300">
          <div className="font-semibold mb-3 text-white">Contact</div>
          <div>hello@auroratravels.example</div>
          <div className="mt-2">+91 98765 43210</div>
        </div>
        
        <div className="text-sm text-gray-300">
          <div className="font-semibold mb-3 text-white">Newsletter</div>
          <div>Subscribe for curated offers and private departures.</div>
          
          {isSubscribed ? (
            <div className="mt-3 p-3 bg-green-500 text-white rounded-lg text-center">
              ✅ Thank you for subscribing!
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="mt-3 space-y-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <input 
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address" 
                  className="flex-1 p-3 border text-black border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  disabled={isLoading}
                />
                <button 
                  type="submit"
                  disabled={isLoading}
                  className={`px-6 py-3 text-white rounded-lg font-medium transition-all ${
                    isLoading 
                      ? 'bg-gray-400 cursor-not-allowed' 
                      : 'bg-blue-500 hover:bg-blue-600'
                  }`}
                >
                  {isLoading ? 'Subscribing...' : 'Subscribe'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
      
      <div className="border-t border-gray-600 pt-6 pb-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Aurora Travels. All rights reserved.
      </div>
    </footer> 
  );
}