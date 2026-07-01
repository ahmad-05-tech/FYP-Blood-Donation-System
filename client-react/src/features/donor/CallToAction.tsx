'use client';

import React from 'react';
import { Link } from 'react-router-dom';
import { FaUserPlus } from 'react-icons/fa';

const CallToAction: React.FC = () => {
  return (
    <section className="relative py-12 text-white overflow-hidden">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=1600&q=80')",
        }}
      ></div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Content */}
      <div className="relative max-w-6xl mx-auto px-6 text-center">
        
        <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
          Be the Reason Someone Smiles Again
        </h2>

        <p className="text-lg md:text-xl max-w-3xl mx-auto mb-10 text-gray-200">
          Every donation counts. Join our trusted donor network and make a real impact.
          Your generosity today could save a life tomorrow.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-6">
          
          <Link
            to="/donor-dashboard/profile"
            className="flex items-center justify-center gap-3 bg-red-600 hover:bg-red-700 px-5 py-2 rounded-full font-bold shadow-lg transition duration-300"
          >
            <FaUserPlus />
            Become a Donor
          </Link>

          <Link
            to="/donor"
            className="border-2 border-white px-5 py-2 rounded-full font-semibold hover:bg-white hover:text-black transition duration-300"
          >
            Explore Donors
          </Link>

        </div>
      </div>
    </section>
  );
};

export default CallToAction;