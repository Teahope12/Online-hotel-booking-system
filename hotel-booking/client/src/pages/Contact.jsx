import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="bg-gray-50 min-h-screen">

      {/* ---------- HERO SECTION ---------- */}
      <div
        className="relative h-[300px] bg-cover bg-center rounded-b-2xl"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center text-center px-4">
          <h1 className="text-4xl md:text-5xl text-white font-bold drop-shadow-lg">
            Contact Us
          </h1>
          <p className="text-gray-200 mt-3 max-w-2xl">
            We’d love to hear from you — feel free to reach out anytime.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">

        {/* ---------- CONTACT INFO CARDS ---------- */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">

          <div className="bg-white shadow-lg rounded-xl p-6 text-center hover:shadow-xl transition">
            <FaEnvelope size={32} className="text-blue-600 mx-auto mb-3" />
            <h3 className="font-semibold text-lg mb-1">Email Us</h3>
            <p className="text-gray-600 text-sm">support@pgbooking.com</p>
          </div>

          <div className="bg-white shadow-lg rounded-xl p-6 text-center hover:shadow-xl transition">
            <FaPhoneAlt size={32} className="text-blue-600 mx-auto mb-3" />
            <h3 className="font-semibold text-lg mb-1">Call Us</h3>
            <p className="text-gray-600 text-sm">+91 98765 43210</p>
          </div>

          <div className="bg-white shadow-lg rounded-xl p-6 text-center hover:shadow-xl transition">
            <FaMapMarkerAlt size={32} className="text-blue-600 mx-auto mb-3" />
            <h3 className="font-semibold text-lg mb-1">Visit Us</h3>
            <p className="text-gray-600 text-sm">
              123 Main Street, Bangalore, India
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-xl p-6 text-center hover:shadow-xl transition">
            <FaClock size={32} className="text-blue-600 mx-auto mb-3" />
            <h3 className="font-semibold text-lg mb-1">Business Hours</h3>
            <p className="text-gray-600 text-sm">Mon–Fri: 9am – 6pm</p>
            <p className="text-gray-600 text-sm">Sat–Sun: 10am – 4pm</p>
          </div>

        </div>

        {/* ---------- CONTACT FORM ---------- */}
        <div className="bg-white shadow-xl rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold mb-6">Send Us a Message</h2>

          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Your Name"
              className="p-3 border rounded-md outline-none focus:border-blue-500"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="p-3 border rounded-md outline-none focus:border-blue-500"
            />
            <input
              type="text"
              placeholder="Phone Number"
              className="p-3 border rounded-md outline-none focus:border-blue-500"
            />
            <input
              type="text"
              placeholder="Subject"
              className="p-3 border rounded-md outline-none focus:border-blue-500"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="md:col-span-2 p-3 border rounded-md outline-none focus:border-blue-500"
            ></textarea>

            <button
              type="submit"
              className="md:col-span-2 bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* ---------- MAP SECTION ---------- */}
        <div className="overflow-hidden rounded-xl shadow-lg">
          <iframe
            title="google-map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0343632169!2d77.5946!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670a245b32f%3A0x44d07b5cc6ce0f69!2sBangalore%20City!5e0!3m2!1sen!2sin!4v1695643212345"
            className="w-full h-[350px] border-0"
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>

      </div>
    </div>
  );
};

export default Contact;
