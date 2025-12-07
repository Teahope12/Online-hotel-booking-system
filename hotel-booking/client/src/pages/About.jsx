import React, { useEffect, useState } from "react";
import {
  FaShieldAlt,
  FaHandshake,
  FaHeadset,
  FaCheckCircle,
} from "react-icons/fa";

const About = () => {
  // Slideshow images
  const images = [
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* ---------- SLIDESHOW HERO SECTION ---------- */}
      <div className="relative h-[350px] overflow-hidden rounded-b-2xl">
        {images.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
            style={{
              backgroundImage: `url('${img}')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          ></div>
        ))}

        {/* Overlay content */}
        <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center text-center px-4">
          <h1 className="text-4xl md:text-5xl text-white font-extrabold drop-shadow-lg">
            About Us
          </h1>
          <p className="text-gray-200 text-lg mt-3 max-w-2xl">
            Creating a seamless way to find comfortable stays — anywhere, anytime.
          </p>
        </div>
      </div>

      {/* ---------- INTRO SECTION ---------- */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <p className="text-center text-gray-700 text-lg md:text-xl leading-relaxed max-w-4xl mx-auto">
          Welcome to our Hotel & PG Booking Platform — your trusted partner in
          finding comfortable, affordable, and verified stays. We are committed
          to offering you a hassle-free booking experience backed by secure
          payments, verified listings, and excellent support.
        </p>

        {/* ---------- WHY CHOOSE US ---------- */}
        <div className="mt-12 bg-white shadow-xl rounded-2xl p-10 border-l-4 border-blue-600">
          <h2 className="text-2xl font-bold mb-8">Why Choose Us?</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 text-center">

            <div>
              <FaShieldAlt size={42} className="text-blue-600 mx-auto mb-4" />
              <h3 className="font-semibold text-lg">Verified Listings</h3>
              <p className="text-gray-600 text-sm mt-2">
                All properties are verified for safety and authenticity.
              </p>
            </div>

            <div>
              <FaHandshake size={42} className="text-blue-600 mx-auto mb-4" />
              <h3 className="font-semibold text-lg">Secure Payments</h3>
              <p className="text-gray-600 text-sm mt-2">
                Pay confidently using encrypted and trusted gateways.
              </p>
            </div>

            <div>
              <FaHeadset size={42} className="text-blue-600 mx-auto mb-4" />
              <h3 className="font-semibold text-lg">24/7 Support</h3>
              <p className="text-gray-600 text-sm mt-2">
                Our customer support is always available to assist you.
              </p>
            </div>

            <div>
              <FaCheckCircle size={42} className="text-blue-600 mx-auto mb-4" />
              <h3 className="font-semibold text-lg">Easy Booking</h3>
              <p className="text-gray-600 text-sm mt-2">
                Book a stay in just a few simple steps.
              </p>
            </div>

          </div>
        </div>

        {/* ---------- OUR VALUES SECTION ---------- */}
        <div className="mt-16 text-center">
          <h2 className="text-3xl font-bold mb-6">Our Values</h2>
          <p className="text-gray-600 max-w-3xl mx-auto mb-10">
            Transparency, trust, and traveler-first innovation define everything we do.
            Our mission is to provide safe, comfortable, and high-quality stays for all.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-2">Transparency</h3>
              <p className="text-gray-600">
                No hidden fees. Clear pricing. Honest listings.
              </p>
            </div>

            <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-2">Quality Service</h3>
              <p className="text-gray-600">
                Only the best stays that meet our strict standards.
              </p>
            </div>

            <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-2">Customer First</h3>
              <p className="text-gray-600">
                Designed for convenience, comfort, and peace of mind.
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
