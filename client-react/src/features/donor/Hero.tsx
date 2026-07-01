'use client';
import React from 'react';
import { Link } from 'react-router-dom';
import { FaShieldHalved, FaHeart, FaArrowRight, FaDroplet } from 'react-icons/fa6';

interface HeroProps {
  title?: string;
  subtitle?: string;
  ctaText?: string;
  ctaLink?: string;
}

const Hero: React.FC<HeroProps> = ({
  title = 'Join Our Life-Saving Donor Network',
  subtitle = 'Connecting generous hearts with those in need. Simple, secure, and life-changing impact in your local community.',
  ctaText = 'Become a Donor',
  ctaLink = '/donor-dashboard/profile',
}) => {
  return (
    <section className="relative w-full min-h-[90vh] flex items-center overflow-hidden bg-[#0A0A0A]">
      {/* 1. Background Image with Refined Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/6753619/pexels-photo-6753619.jpeg"
          alt="Healthcare background"
          className="w-full h-full object-cover transition-transform duration-[10s] hover:scale-110"
        />
        <div className="absolute inset-0 bg-linear-to-r from-black via-black/70 to-transparent z-10" />
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-black/20 z-10" />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          {/* Badge using the corrected Icon name */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-full mb-8">
            <FaShieldHalved className="text-red-500 text-sm" />
            <span className="text-white text-xs font-bold uppercase tracking-[0.2em]">Verified Safety Protocol</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-black text-white leading-[1.05] mb-8 drop-shadow-2xl">
            {title.split(' ').map((word, i) => (
              <span key={i} className={word === 'Life-Saving' ? 'text-red-600' : ''}>
                {word}{' '}
              </span>
            ))}
          </h1>
          
          <p className="text-gray-300 text-lg md:text-2xl mb-12 leading-relaxed max-w-xl font-light">
            {subtitle}
          </p>

          <div className="flex flex-wrap gap-5">
            <Link
              to={ctaLink}
              className="group flex items-center gap-3 bg-[#9F0712] hover:bg-red-700 text-white font-bold px-5 py-3 rounded-2xl shadow-[0_15px_30px_-5px_rgba(159,7,18,0.4)] transition-all hover:-translate-y-1 active:scale-95"
            >
              {ctaText}
              <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
            </Link>
            
            <Link 
              to="/donor"
              className="flex items-center gap-3 bg-white/5 hover:bg-white/10 text-white border border-white/20 backdrop-blur-xl font-bold px-5 py-3 rounded-2xl transition-all hover:border-white/40"
            >
              Find Blood
              <FaDroplet className="text-red-500" />
            </Link>
          </div>

          <div className="mt-16 flex items-center gap-12">
            <div className="flex flex-col">
              <span className="text-3xl font-black text-white">12k+</span>
              <span className="text-red-500 text-xs font-bold uppercase tracking-widest">Active Donors</span>
            </div>
            <div className="w-px h-12 bg-linear-to-b from-transparent via-white/20 to-transparent"></div>
            <div className="flex flex-col">
              <span className="text-3xl font-black text-white">45</span>
              <span className="text-red-500 text-xs font-bold uppercase tracking-widest">Global Cities</span>
            </div>
          </div>
        </div>
      </div>

      <div className="hidden lg:block absolute -bottom-20 -right-20 opacity-[0.03] pointer-events-none">
        <FaHeart size={600} className="text-white" />
      </div>
    </section>
  );
};

export default Hero;