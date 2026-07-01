"use client";

import React from 'react';
import Image from 'next/image';
import { ShieldCheck, Zap, Users, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import GlobalHeading from '@/components/common/GlobalHeading';

const highlights = [
  {
    id: 1,
    icon: <ShieldCheck size={40} />,
    title: "Safety First",
    description: "Every donor is verified, and every process follows strict medical standards to ensure safety for all.",
    image: "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=75",
    accent: "from-emerald-600 to-teal-600"
  },
  {
    id: 2,
    icon: <Zap size={40} />,
    title: "Quick Response",
    description: "Our algorithm matches requests with the nearest available donors instantly to save critical time.",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=75",
    accent: "from-amber-600 to-orange-600"
  },
  {
    id: 3,
    icon: <Users size={40} />,
    title: "Community Support",
    description: "Join a network of thousands of volunteers ready to help in emergencies and disasters.",
    image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=75",
    accent: "from-blue-600 to-indigo-600"
  }
];

const ServiceHighlights = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 }
    }
  };

  return (
    <section className="relative py-16 md:py-24 bg-gradient-to-b from-slate-50 via-white to-slate-50 overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-red-500/5 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <GlobalHeading
          badge="Why Choose Us"
          badgeIcon={Award}
          title={<span>Dedicated to <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-700">Saving Lives</span></span>}
          className="mb-16"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10"
        >
          {highlights.map((item) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { type: "spring", stiffness: 140, damping: 18 } }}
              className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-slate-100 overflow-hidden h-full"
            >
              {/* Background Image with Overlay */}
              <div className="absolute inset-0 h-full">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/20 group-hover:from-black/80 transition-all duration-700 ease-in-out" />
              </div>

              {/* Content Overlay */}
              <div className="relative z-10 p-8 md:p-10 h-full flex flex-col justify-between min-h-[420px]">
                {/* Icon Badge */}
                <motion.div
                  whileHover={{ scale: 1.15, rotate: 8, transition: { type: "spring", stiffness: 180, damping: 20 } }}
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.accent} text-white flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-500 flex-shrink-0 mb-6`}
                >
                  {item.icon}
                </motion.div>

                {/* Text Content */}
                <div>
                  <h3 className="text-2xl md:text-3xl font-black text-white mb-3 leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-slate-200 leading-relaxed text-base md:text-lg">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Accent */}
                <div className="mt-6 pt-6 border-t border-white/20 flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${item.accent}`} />
                  <span className="text-xs font-semibold text-white/80 uppercase tracking-wider">Learn More</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServiceHighlights;
