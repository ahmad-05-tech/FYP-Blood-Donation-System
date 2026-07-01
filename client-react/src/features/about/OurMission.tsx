'use client';

import { Link } from 'react-router-dom';
import Image from 'next/image';
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const MissionSection = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-cubic',
    });
  }, []);

  return (
    <section className="relative py-12  overflow-hidden bg-white">
      {/* Background Decorative Blobs */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-red-50 rounded-full blur-[120px] opacity-50 -z-10" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-96 h-96 bg-blue-50 rounded-full blur-[120px] opacity-50 -z-10" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Image Container with Advanced Effects */}
          <div 
            className="w-full lg:w-1/2 relative group"
            data-aos="zoom-in-right"
          >
            {/* The "Floating" Accent Frame */}
            <div className="absolute -inset-4  rounded-4xl -z-10 transition-transform duration-700 group-hover:rotate-2 group-hover:scale-102" />
            
            <div className="relative rounded-3xl shadow-2xl w-full aspect-[4/5] lg:h-[600px] overflow-hidden bg-gray-100">
              <Image
                alt="Muhammad Ahmad - Founder"
                src="/images/ahmad.png" 
                fill
                className="object-cover transition-transform duration-1000 ease-in-out group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
              
              {/* Modern Glass Overlay on Hover */}
              <div className="absolute inset-0 bg-linear-to-t from-[#1D3557]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Dynamic Shine Effect */}
              <div className="absolute top-0 -inset-full h-full w-1/2 z-10 block transform -skew-x-12 bg-linear-to-r from-transparent via-white/40 to-transparent group-hover:animate-shine" />
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 bg-white px-5 py-2 rounded-2xl shadow-xl hidden md:block" data-aos="fade-up" data-aos-delay="400">
              <p className="text-[#9F0712] font-black text-3xl">100%</p>
              <p className="text-[#1D3557] text-sm font-semibold uppercase tracking-wider">Verified Donors</p>
            </div>
          </div>

          {/* Text Content */}
          <div 
            className="w-full lg:w-1/2"
            data-aos="fade-left"
          >
            <div className="space-y-8">
              <div>
                <span className="inline-block px-4 py-2 mb-6 text-xs font-bold tracking-[0.2em] text-[#9F0712] uppercase bg-red-50 rounded-full">
                  Meet the Founder
                </span>
                <h2 className="text-4xl md:text-5xl  font-black text-[#1D3557] leading-[1.1]">
                  Transforming <span className="text-[#9F0712]">Hope</span> <br />
                  Into Action.
                </h2>
              </div>

              <div className="space-y-6">
                <p className="text-xl text-gray-600 leading-relaxed">
                  Hi! I am <span className="font-extrabold text-transparent bg-clip-text bg-linear-to-r from-[#9F0712] to-[#1D3557]">Muhammad Ahmad</span>, 
                  a student at BZU. I saw families struggling in silence during emergencies, and I knew technology could provide a faster heartbeat for our community.
                </p>

                <div className="relative p-8 bg-gray-50 rounded-2xl border-l-8 border-[#9F0712] shadow-sm">
                  <p className="text-lg text-[#1D3557] font-medium italic leading-relaxed">
                    &quot;Our platform removes the barriers of fear and time, connecting 
                    verified donors to those in urgent need within seconds, not hours.&quot;
                  </p>
                </div>

                <p className="text-lg text-gray-500 leading-relaxed">
                  By building a <span className="text-[#1D3557] font-bold">reliable, real-time network</span>, 
                  we ensure that no family ever feels helpless when searching for the gift of life.
                </p>
              </div>

              <div className="pt-4">
                <Link
                  to="/about#impact"
                  className="group relative px-5 py-2 bg-[#1D3557] text-white font-bold rounded-2xl overflow-hidden transition-all hover:bg-[#A90619] active:scale-95 shadow-lg shadow-blue-900/10 inline-flex"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Our Full Story
                    <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                  </span>
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>

      <style>{`
        @keyframes shine {
          100% {
            left: 125%;
          }
        }
        .animate-shine {
          animation: shine 0.8s ease-in-out;
        }
      `}</style>
    </section>
  );
};

export default MissionSection;