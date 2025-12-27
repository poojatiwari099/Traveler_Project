import React from 'react'
import { motion } from 'framer-motion'

export default function DestinationCard({ img, title, subtitle, price }) {
  return (
    <motion.div whileHover={{ scale: 1.03 }} className="premium-card overflow-hidden shadow-lg">
      <div className="relative h-56">
        <img src={img} alt={title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"></div>
        <div className="absolute left-4 bottom-4 text-white">
          <div className="font-semibold text-lg">{title}</div>
          <div className="text-sm">{subtitle}</div>
        </div>
      </div>
      <div className="p-4 flex items-center justify-between">
        <div className="text-sm text-gray-600">From <span className="font-semibold text-black">{price}</span></div>
        <button className="px-3 py-2 rounded-md" style={{background:'var(--charcoal)',color:'white'}}>Book</button>
      </div>
    </motion.div>
  )
}
