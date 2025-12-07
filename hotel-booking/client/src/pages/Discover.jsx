import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Discover = () => {
  const [hotels, setHotels] = useState([]);
  const navigate = useNavigate();

  const fetchHotels = async () => {
    try {
      const { data } = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/api/post/get-all-posts`
      );
      setHotels(data.posts || []);
    } catch (error) {
      console.log("Error fetching hotels:", error);
    }
  };

  useEffect(() => {
    fetchHotels();
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen pb-10">

      {/* HERO SECTION */}
      <div
        className="relative h-[280px] bg-cover bg-center rounded-b-3xl shadow-lg"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50 rounded-b-3xl flex flex-col justify-center items-center text-center px-4">
          <h1 className="text-white font-extrabold text-4xl md:text-5xl drop-shadow-lg">
            Find Your Perfect Stay
          </h1>
          <p className="text-gray-200 mt-2 text-lg md:text-xl">
            Hotels • PGs • Hostels • Rentals — All in one place
          </p>
        </div>
      </div>

      {/* POPULAR CATEGORIES */}
      <section className="max-w-7xl mx-auto px-6 mt-12">
        <h2 className="text-2xl font-bold mb-5">Popular Categories</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            {
              title: "Hotels",
              img: "https://s3-media0.fl.yelpcdn.com/bphoto/YbaOv1yBKiwfRDETmvOG-w/o.jpg",
            },
            {
              title: "PG / Hostels",
              img: "https://images.unsplash.com/photo-1586105251261-72a756497a11?auto=format&fit=crop&w=500&q=60",
            },
            {
              title: "Luxury Rooms",
              img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=500&q=60",
            },
            {
              title: "Budget Stays",
              img: "https://images.pexels.com/photos/172872/pexels-photo-172872.jpeg",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="rounded-xl bg-white shadow hover:shadow-lg transition overflow-hidden cursor-pointer"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-32 object-cover"
              />
              <div className="p-3 text-center text-md font-semibold text-gray-800">
                {item.title}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TRENDING CITIES */}
      <section className="max-w-7xl mx-auto px-6 mt-12">
        <h2 className="text-2xl font-bold mb-5">Trending Cities</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            {
              name: "Bangalore",
              img: "https://www.birlaojasvi.ind.in/images/birla/what-is-the-cheapest-area-in-bangalore.webp",
            },
            {
              name: "Hyderabad",
              img: "https://voiceofadventure.com/wp-content/uploads/2021/03/Hyderabad-feature.jpg",
            },
            {
              name: "Kolkata",
              img: "https://wallpapercave.com/wp/wp4631472.jpg",
            },
            {
              name: "Mumbai",
              img: "https://wallpaperaccess.com/full/1616141.jpg",
            },
          ].map((city, index) => (
            <div
              key={index}
              className="rounded-xl overflow-hidden shadow hover:shadow-lg transition cursor-pointer"
            >
              <img
                src={city.img}
                className="w-full h-32 object-cover"
                alt={city.name}
              />
              <div className="p-3 text-center font-semibold">{city.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ❌ FEATURED STAYS REMOVED */}

    </div>
  );
};

export default Discover;
