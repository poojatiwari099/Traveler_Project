import React from "react";
import Slider from "react-slick";

// Example data
const packages = [
  {
    title: "PRECIOUS ANDAMAN (PORT BLAIR: 4 NIGHTS; NEIL: 1 NIGHT & HAVELOCK: 1 NIGHT)",
    duration: "6 NIGHTS 7 DAYS",
    img: "/images/package1.jpg",
  },
  {
    title: "EXPLORE ANDAMAN (PORT BLAIR: 2 NIGHTS; NEIL: 1 NIGHT & HAVELOCK: 2 NIGHT)",
    duration: "5 NIGHTS 6 DAYS",
    img: "/images/package2.jpg",
  },
  {
    title: "EXPLORE ANDAMAN (PORT BLAIR: 3 NIGHTS; NEIL: 1 NIGHT & HAVELOCK: 1 NIGHT)",
    duration: "5 NIGHTS 6 DAYS",
    img: "/images/package3.jpg",
  },
  {
    title: "EXPERIENCE ANDAMAN (PORT BLAIR: 4 NIGHTS & HAVELOCK: 1 NIGHTS)",
    duration: "5 NIGHTS 6 DAYS",
    img: "/images/package4.jpg",
  },
];

export default function HolidaySlider() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3, // Number of cards to show
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2, slidesToScroll: 1 },
      },
      {
        breakpoint: 600,
        settings: { slidesToShow: 1, slidesToScroll: 1 },
      },
    ],
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">India & Around Holiday Packages</h2>
      <Slider {...settings}>
        {packages.map((pkg, index) => (
          <div key={index} className="p-2">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <img src={pkg.img} alt={pkg.title} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-sm font-semibold mb-2">{pkg.title}</h3>
                <p className="text-gray-600 mb-2">Duration: {pkg.duration}</p>
                <button className="bg-blue-400 text-white px-4 py-2 rounded hover:bg-blue-500">
                  Enquiry
                </button>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
