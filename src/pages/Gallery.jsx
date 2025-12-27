import React, { useState } from "react";
import IMAGES from "../Config/Images";

export default function Gallery() {
  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <div className="max-w-7xl mx-auto py-12 px-4">
      <h2 className="text-4xl font-bold mb-12 text-center text-gray-800">
        Travel Gallery
      </h2>

      {/* Image Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        {IMAGES.gallery.map((img, index) => (
          <div
            key={index}
            className="relative overflow-hidden rounded-xl shadow-2xl cursor-pointer group"
            onClick={() => setSelectedImg(img)}
          >
            <img
              src={img}
              alt={`Gallery ${index + 1}`}
              className="w-full h-56 object-cover transform transition duration-500 group-hover:scale-110 group-hover:brightness-75"
            />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-500">
              <span className="text-white font-semibold text-lg bg-black/50 px-4 py-2 rounded">
                View Image
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {selectedImg && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          onClick={() => setSelectedImg(null)}
        >
          <img
            src={selectedImg}
            alt="Selected"
            className="max-h-[90vh] max-w-[90vw] rounded-lg shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
