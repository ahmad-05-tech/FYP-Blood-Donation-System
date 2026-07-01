"use client";

import React from 'react';
import { Info, Droplet, Heart, Users, Activity } from 'lucide-react';
import GlobalHeading from '@/components/common/GlobalHeading';
import { motion } from 'framer-motion';

const BloodAwareness = () => {
  const facts = [
    {
      id: 1,
      icon: Droplet,
      title: "O-",
      label: "Universal Donor",
      description: "Can give to anyone.",
      color: "text-red-600",
      bgColor: "bg-red-50",
      accent: "from-red-500 to-pink-500"
    },
    {
      id: 2,
      icon: Users,
      title: "AB+",
      label: "Universal Recipient",
      description: "Can receive from anyone.",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      accent: "from-blue-500 to-cyan-500"
    },
    {
      id: 3,
      icon: Activity,
      title: "450ml",
      label: "One Donation",
      description: "Standard safe volume.",
      color: "text-amber-600",
      bgColor: "bg-amber-50",
      accent: "from-amber-500 to-orange-500"
    },
    {
      id: 4,
      icon: Heart,
      title: "3 Lives",
      label: "Maximum Impact",
      description: "Saved per donation.",
      color: "text-pink-600",
      bgColor: "bg-pink-50",
      accent: "from-pink-500 to-rose-500"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-white via-slate-50 to-white overflow-hidden relative">
      
      {/* Background Decorations */}
      <motion.div
        animate={{ opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-cyan-500/10 to-transparent rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Side - Video */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className="relative h-[450px] md:h-[550px] lg:h-[650px] rounded-3xl overflow-hidden shadow-2xl group"
          >
            <video
              src="/images/blood.mp4"
              poster="/images/bloodPoster1.png"
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
            />
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent group-hover:from-black/60 transition-all duration-700 ease-in-out" />
            
            {/* Bottom Text with Animation */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              viewport={{ once: true }}
              className="absolute bottom-0 left-0 right-0 p-8 text-white group-hover:pb-10 transition-all duration-700 ease-in-out"
            >
              <p className="text-sm font-medium tracking-wider uppercase opacity-90 mb-2">Critical Information</p>
              <p className="text-2xl md:text-3xl font-black leading-tight">Every 2 Seconds, Someone in the World Needs Blood</p>
            </motion.div>

            {/* Border Glow Effect */}
            <div className="absolute inset-0 rounded-3xl border-2 border-red-500/0 group-hover:border-red-500/30 transition-colors duration-700 ease-in-out" />
          </motion.div>

          {/* Right Side - Content */}
          <div className="flex flex-col justify-center">
            <GlobalHeading
              badge="Blood Facts"
              badgeIcon={Info}
              title={<span>Understanding <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-700">Blood Types</span></span>}
              description="Knowing your blood type is crucial. Not all blood types are compatible, and in emergencies, receiving the right type can be a matter of life and death."
              align="left"
              className="mb-12"
            />

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-5"
            >
              {facts.map((fact) => (
                <motion.div
                  key={fact.id}
                  variants={itemVariants}
                  whileHover={{ y: -6, transition: { type: "spring", stiffness: 140, damping: 18 } }}
                  className="group relative"
                >
                  {/* Card Background */}
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${fact.accent} opacity-0 group-hover:opacity-15 transition-opacity duration-300 blur-lg`} />

                  {/* Content */}
                  <div className={`relative flex items-start p-5 rounded-2xl ${fact.bgColor} border border-current border-opacity-20 group-hover:border-opacity-40 group-hover:shadow-lg transition-all duration-300`}>
                    <div className={`p-3 rounded-xl ${fact.bgColor} ${fact.color} mr-4 group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}>
                      <fact.icon size={24} />
                    </div>
                    <div className="flex-grow">
                      <h4 className={`text-2xl font-bold ${fact.color} mb-1`}>{fact.title}</h4>
                      <p className="text-sm font-semibold text-slate-900 group-hover:text-slate-950">{fact.label}</p>
                      <p className="text-xs text-slate-600 group-hover:text-slate-700 mt-1">{fact.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Info Message */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              viewport={{ once: true }}
              className="mt-10 pt-8 border-t border-slate-200"
            >
              <p className="text-sm text-slate-600 leading-relaxed">
                <span className="font-semibold text-slate-900">Did you know?</span> Your blood type is determined by genetics and plays a critical role in emergencies. By understanding your blood type and that of your loved ones, you can make a life-saving difference in times of crisis.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BloodAwareness;
