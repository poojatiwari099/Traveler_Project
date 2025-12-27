import React, { useState } from "react";

export default function Booking() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    guests: "",
    notes: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("✅ Booking request submitted successfully!");
    setForm({ name: "", email: "", phone: "", guests: "", notes: "" });
  };

  return (
    <section
      className="relative flex items-center justify-center py-20 px-6 bg-cover bg-center bg-no-repeat"

    >
      <div className="absolute inset-0 bg-white"></div>

      <div className="relative w-full max-w-3xl bg-white/10 backdrop-blur-md p-8 md:p-10 rounded-2xl shadow-2xl text-white ">
        <h2 className="text-4xl font-bold text-center mb-8 font-playfair text-black">
          Book Your <span className="text-blue-600">Luxury Trip</span>
        </h2>

        <form onSubmit={handleSubmit} className="grid gap-6">
          {/* Name */}
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Full Name"
            className="p-4 rounded-md bg-white/20 placeholder-black text-black focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />

          {/* Email */}
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="Email Address"
            className="p-4 rounded-md bg-white/20 placeholder-black text-black focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />

          {/* Phone */}
          <input
            type="text"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="Phone Number"
            className="p-4 rounded-md bg-white/20 placeholder-black text-black focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          {/* Guests */}
          <select
            value={form.guests}
            onChange={(e) => setForm({ ...form, guests: e.target.value })}
            className={`p-4 rounded-md bg-white/20 text-black focus:outline-none focus:ring-2 focus:ring-blue-400 ${
              form.guests === "" ? "text-black " : "text-black "
            }`}
          >
            <option value="" disabled hidden>
              No. of Guests
            </option>
            <option value="1">1 Guest</option>
            <option value="2">2 Guests</option>
            <option value="3">3 Guests</option>
            <option value="4">4 Guests</option>
            <option value="5+">5+ Guests</option>
          </select>

          {/* Notes */}
          <textarea
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            placeholder="Additional Notes"
            rows={4}
            className="p-4 rounded-md bg-white/20 placeholder-black text-black focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          {/* Button */}
          <button
            type="submit"
            className="w-full py-3 mt-2 bg-blue-500 text-black font-semibold rounded-md hover:bg-blue-600 transition duration-300"
          >
            Submit Booking
          </button>
        </form>
      </div>
    </section>
  );
}
