import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

export default function HotelPage() {
  const { id } = useParams();
  const [hotel, setHotel] = useState(null);

  const fetchHotel = async () => {
    const { data } = await axios.get(
      `${import.meta.env.VITE_API_BASE_URL}/api/post/get-post/${id}`
    );
    setHotel(data.post);
  };

  useEffect(() => {
    fetchHotel();
  }, []);

  if (!hotel) return <div>Loading...</div>;

  return (
    <div className="p-6">
      <img src={hotel.images[0]} className="w-full h-64 object-cover rounded-lg" />
      <h1 className="text-3xl font-bold mt-4">{hotel.title}</h1>
      <p className="text-gray-700">{hotel.description}</p>
      <p className="text-blue-600 font-bold text-xl mt-2">
        ₹{hotel.price}/month
      </p>
    </div>
  );
}
