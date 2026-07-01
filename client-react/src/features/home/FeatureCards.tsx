"use client";

import React from 'react';
import { motion } from 'framer-motion';
import GlobalHeading from '@/components/common/GlobalHeading';
import { Heart, Search, Droplet, Bell, Activity, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const features = [
  {
    id: 1,
    title: "Find Donors",
    description: "Connect with verified blood donors in your local area instantly with smart matching.",
    icon: Search,
    link: "/find-donors",
    accent: "from-blue-500 to-cyan-500"
  },
  {
    id: 2,
    title: "Request Blood",
    description: "Post urgent blood requests and reach thousands of donors in real-time.",
    icon: Droplet,
    link: "/request-blood",
    accent: "from-red-500 to-pink-500"
  },
  {
    id: 3,
    title: "Real-time Alerts",
    description: "Receive instant notifications when someone nearby needs your blood type.",
    icon: Bell,
    link: "/notifications",
    accent: "from-amber-500 to-orange-500"
  },
  {
    id: 4,
    title: "Track Impact",
    description: "See how your donations are saving lives and making a real difference.",
    icon: Activity,
    link: "/impact",
    accent: "from-emerald-500 to-green-500"
  }
];

const FeatureCards = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.8 }
    }
  };

  return (
    <section 
      className="relative py-16 md:py-24 bg-black/95 overflow-hidden"
      style={{ 
        backgroundImage: "url('https://images.unsplash.com/photo-1615461066841-6116e61058f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')",
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      {/* Multiple Layer Overlays for Better Appearance */}
      <div className="absolute inset-0 bg-black/70" />
      <div className="absolute inset-0 bg-gradient-to-br from-red-950/20 via-transparent to-cyan-950/20" />
      
      {/* Animated Background Gradients */}
      <motion.div
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-red-500/10 to-transparent rounded-full blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, delay: 1 }}
        className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-cyan-500/10 to-transparent rounded-full blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <GlobalHeading
          theme="dark"
          badge="Our Services"
          badgeIcon={Heart}
          title={<span>How We <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-pink-400">Help</span></span>}
          description="Connecting donors and recipients seamlessly with intelligent technology."
          className="mb-16"
        />
        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.id}
              variants={itemVariants}
              whileHover={{ y: -16, transition: { type: "spring", stiffness: 140, damping: 18 } }}
              className="group relative"
            >
              {/* Card Container with Gradient Border */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.accent} opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-xl`} />
              
              {/* Main Card */}
              <div className="relative p-8 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 group-hover:border-white/40 shadow-xl hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
                
                {/* Icon Container */}
                <motion.div
                  whileHover={{ scale: 1.25, rotate: -8, transition: { type: "spring", stiffness: 180, damping: 20 } }}
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.accent} text-white flex items-center justify-center mb-6 shadow-lg group-hover:shadow-2xl transition-all duration-500`}
                >
                  <feature.icon size={28} strokeWidth={2} />
                </motion.div>
                
                {/* Title */}
                <h3 className="text-xl lg:text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-red-300 group-hover:to-pink-300 transition-all duration-500">
                  {feature.title}
                </h3>
                
                {/* Description */}
                <p className="text-white/70 text-sm lg:text-base leading-relaxed mb-6 flex-grow group-hover:text-white/90 transition-colors duration-500">
                  {feature.description}
                </p>
                
                {/* Status Badge and Link */}
                <div className="flex items-center justify-between pt-6 border-t border-white/10 group-hover:border-white/30 transition-colors duration-500">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-white/10 group-hover:bg-white/20 text-white/80 uppercase tracking-wider transition-all duration-500">
                    Available
                  </span>
                  <motion.div
                    whileHover={{ x: 6, transition: { duration: 0.5 } }}
                    className="text-white/60 group-hover:text-white transition-colors duration-500"
                  >
                    <ArrowRight size={20} />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeatureCards;
