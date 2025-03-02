import React from 'react';
import { useNavigate } from 'react-router-dom';
import EarthView from '../components/Earth';

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-black to-blue-900 flex p-6 overflow-hidden">
      <div className="w-[80%] ml-20 mt-30 max-w-5xl bg-gray-800 p-12 rounded-2xl shadow-2xl grid grid-cols-1 md:grid-cols-2 gap-8 h-[500px] md:min-h-auto">
        {/* Left Side - Title & Text */}
        <div className="flex flex-col justify-between">
          <h1 className="text-5xl font-extrabold text-white leading-tight">
            Step Into the <br /> <span className="text-blue-500">Unknown</span>
          </h1>
          <p className="text-lg text-gray-300 mt-2">
            Are you bored of the same old news from this world? What if you
            could explore the headlines from a <b>parallel universe</b>?  
            <br />
          </p>
          <span className="text-blue-500 font-semibold mt-13">
              AI-generated news like you've never seen before.
          </span>
          
          <button
            onClick={() => navigate("/news")}
            className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold shadow-lg hover:bg-blue-700 transition"
          >
            Discover Now →
          </button>
        </div>

        {/* Right Side - White Box */}
        <div className="bg-gray-900 p-2 rounded-2xl shadow-md flex items-center justify-center">
          <div className="h-full w-full rounded-xl">
            <EarthView />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
