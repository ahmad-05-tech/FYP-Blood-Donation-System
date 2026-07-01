'use client';
import React from 'react';
import { Link } from 'react-router-dom';
import { FaShieldHalved, FaArrowRight, FaDroplet, FaHeart } from 'react-icons/fa6';

const Hero = () => {
  return (
    <section className="relative w-full min-h-[85vh] flex items-center justify-center overflow-hidden bg-[#0A0A0A] py-12">
      
      {/* Background with optimized overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/6754180/pexels-photo-6754180.jpeg"
          alt="Mission background"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/80 via-black/40 to-[#0A0A0A] z-10" />
      </div>

      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center">
        
        {/* Compact Badge */}
        <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full mb-6">
          <FaShieldHalved className="text-red-500 text-xs" />
          <span className="text-white text-[10px] font-bold uppercase tracking-[0.2em]">
            Who We Are
          </span>
        </div>

        {/* Title: Tightened leading and tracking */}
        <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-4 tracking-tight">
          About Our <span className="text-red-600">Mission</span>
        </h1>

        {/* Subtitle: More concise to prevent "wall of text" */}
        <p className="text-gray-300 text-base md:text-lg mb-8 leading-relaxed max-w-2xl mx-auto font-light">
          We connect communities to ensure safe, timely, and trusted access to blood for everyone in need.
        </p>

        {/* Action Row */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <Link
            to="/about#story"
            className="group flex items-center gap-2 bg-[#9F0712] hover:bg-red-700 text-white text-sm font-bold px-7 py-3.5 rounded-xl transition-all hover:-translate-y-0.5"
          >
            Our Full Story
            <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            to="/about#impact"
            className="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white text-sm border border-white/10 backdrop-blur-md font-bold px-7 py-3.5 rounded-xl transition-all"
          >
            Our Impact
            <FaDroplet className="text-red-500" />
          </Link>
        </div>

        {/* Stats: Horizontal and integrated */}
        <div className="flex justify-center items-center gap-12 border-t border-white/10 pt-8">
          <div className="text-center">
            <p className="text-2xl md:text-3xl font-black text-white">12k+</p>
            <p className="text-red-500 text-[10px] font-bold uppercase tracking-widest">Donors</p>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div className="text-center">
            <p className="text-2xl md:text-3xl font-black text-white">45</p>
            <p className="text-red-500 text-[10px] font-bold uppercase tracking-widest">Cities</p>
          </div>
        </div>
      </div>

      {/* Subtle Background Icon */}
      <FaHeart className="hidden lg:block absolute -bottom-10 -right-10 opacity-[0.03] text-white rotate-12" size={400} />
    </section>
  );
};

export default Hero;