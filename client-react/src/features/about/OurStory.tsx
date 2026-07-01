'use client';

import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
// Use simple number rendering to avoid runtime component import issues
// Keep styling identical to previous CountUp usage
import { Users, Heart, Hospital } from 'lucide-react';

const OurStoryPage = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-cubic',
    });
  }, []);

  const stats = [
    { value: 480, label: 'Registered Donors', icon: <Users className="text-[#9F0712] text-5xl mb-4" size={48} /> },
    { value: 320, label: 'Recovered Patients', icon: <Heart className="text-[#9F0712] text-5xl mb-4" size={48} /> },
    { value: 15, label: 'Hospitals Connected', icon: <Hospital className="text-[#9F0712] text-5xl mb-4" size={48} /> },
    { value: 4, label: 'Team Members', icon: <Users className="text-[#9F0712] text-5xl mb-4" size={48} /> },
  ];

  return (
    <main className="relative bg-white overflow-hidden" id="impact">
      {/* Impact Section */}
      <section className="relative py-12 bg-linear-to-br from-[#9F0712]/10 to-[#1D3557]/10 overflow-hidden">
        {/* Decorative Background Blurs */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-red-50 rounded-full blur-[120px] opacity-50 -z-10" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-50 rounded-full blur-[120px] opacity-50 -z-10" />

        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h2
            className="text-4xl md:text-5xl font-black text-[#1D3557] mb-6"
            data-aos="fade-up"
          >
            Our Impact & Success
          </h2>
          <p
            className="text-gray-700 text-lg md:text-xl mb-16 max-w-3xl mx-auto"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Connecting donors and patients, transforming lives, and building a reliable network of verified support.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">
            {stats.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl shadow-lg p-8 flex flex-col items-center justify-center hover:scale-105 transition-transform duration-300"
                data-aos="zoom-in"
                data-aos-delay={idx * 150}
              >
                {item.icon}
                <h3 className="text-4xl font-extrabold text-[#1D3557]">
                  {item.value.toLocaleString()}+
                </h3>
                <p className="text-gray-600 uppercase tracking-wider mt-2">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default OurStoryPage;