import React from "react";

const Activities = () => {
  const activities = [
    {
      title: "Local Sightseeing",
      img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
      desc: "Discover famous landmarks and cultural attractions near your stay.",
    },
    {
      title: "Adventure Sports",
      img: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da",
      desc: "Try trekking, kayaking, zip-lining, and more thrilling experiences.",
    },
    {
      title: "City Walk Tours",
      img: "https://images.unsplash.com/photo-1500048993953-d23a436266cf",
      desc: "Take guided tours and explore the local culture and history.",
    },
    {
      title: "Food Exploration",
      img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
      desc: "Taste authentic cuisine from top-rated restaurants and street food spots.",
    },
    {
      title: "Shopping",
      img: "https://images.unsplash.com/photo-1522199710521-72d69614c702",
      desc: "Visit local malls, street markets, and boutique shops.",
    },
    {
      title: "Nightlife",
      img: "https://images.unsplash.com/photo-1519677100203-a0e668c92439",
      desc: "Experience pubs, lounges, live music, and nightlife activities.",
    },
    {
      title: "Relaxation & Spa",
      img: "https://purespadirect.com/cdn/shop/articles/essential_oils_in_a_spa_15160.jpg?v=1725289755&width=750",
      desc: "Enjoy spa treatments, wellness centers, and peaceful relaxation.",
    },
    {
      title: "Cultural Events",
      img: "https://images.unsplash.com/photo-1544986581-efac024faf62",
      desc: "Attend festivals, exhibitions, theatre shows, and art events.",
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <h1 className="text-4xl font-bold text-center mb-4">Explore Activities</h1>
        <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
          Discover exciting things to do during your stay — from sightseeing to adventure,
          shopping, nightlife, and cultural experiences.
        </p>

        {/* Activities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
          {activities.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition cursor-pointer"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <h2 className="text-xl font-semibold">{item.title}</h2>
                <p className="text-gray-600 mt-2 text-sm">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </div>
  );
};

export default Activities;
