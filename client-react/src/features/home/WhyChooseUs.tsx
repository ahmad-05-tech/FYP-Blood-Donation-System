"use client";

import React from 'react';
import { ShieldCheck, Clock, Award, UserCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import GlobalHeading from '@/components/common/GlobalHeading';

const reasons = [
  {
    icon: <ShieldCheck size={48} />,
    title: "Safety",
    description: "Rigorous health screenings and state-of-the-art sterile equipment ensure donor and recipient safety above all.",
    accent: "from-emerald-500 to-teal-500",
    index: 0
  },
  {
    icon: <Clock size={48} />,
    title: "Access",
    description: "With mobile camps and centers across the country, donating or receiving blood is never more than a few miles away.",
    accent: "from-orange-500 to-amber-500",
    index: 1
  },
  {
    icon: <Award size={48} />,
    title: "Quality",
    description: "We maintain the highest standards of blood processing, storage, and transport to preserve vital components.",
    accent: "from-blue-500 to-indigo-500",
    index: 2
  },
  {
    icon: <UserCheck size={48} />,
    title: "Personalization",
    description: "Tailored donor experiences, reminders, and health insights make your journey with us unique and rewarding.",
    accent: "from-pink-500 to-rose-500",
    index: 3
  }
];

const WhyChooseUs = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-white via-slate-50 to-white text-slate-900 relative overflow-hidden">
      
      {/* Animated Background Elements */}
      <motion.div
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-red-500/10 to-transparent rounded-full blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, delay: 1 }}
        className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-cyan-500/10 to-transparent rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <GlobalHeading
          theme="light"
          badge="Our Values"
          badgeIcon={ShieldCheck}
          title={<span>Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-700">ImpactLife</span>?</span>}
          description="We are committed to building a healthier future through innovation, care, and community."
          className="mb-16"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {reasons.map((reason) => (
            <motion.div
              key={reason.index}
              variants={itemVariants}
              className="group relative"
            >
              {/* Card Background */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br from-white to-slate-50 border border-slate-200 group-hover:border-red-200 transition-all duration-300`} />


              {/* Content */}
              <div className="relative p-8 flex flex-col items-start h-full">
                
                {/* Icon */}
                <div className={`p-4 rounded-2xl bg-gradient-to-br ${reason.accent} text-white mb-6 shadow-md`}>
                  {reason.icon}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold mb-4">
                  {reason.title}
                </h3>

                {/* Description */}
                <p className="text-slate-600 leading-relaxed flex-grow">
                  {reason.description}
                </p>

                {/* Bottom Accent Line */}
                <div className={`mt-6 pt-6 border-t border-slate-200 w-full flex items-center gap-2`}>
                  <div className={`w-8 h-1 rounded-full bg-gradient-to-r ${reason.accent}`} />
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Key Strength</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 pt-16 border-t border-slate-200 flex flex-col md:flex-row items-center justify-center md:justify-around gap-8"
        >
          {[
            { number: "50K+", label: "Active Donors" },
            { number: "99.8%", label: "Safety Rate" },
            { number: "2min", label: "Avg Response" }
          ].map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="text-center"
            >
              <p className="text-3xl md:text-4xl font-black bg-gradient-to-r from-red-600 to-red-700 bg-clip-text text-transparent mb-2">
                {stat.number}
              </p>
              <p className="text-slate-600 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
