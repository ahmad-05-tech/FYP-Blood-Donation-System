"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Sparkles, ShieldCheck, Gauge, ArrowRight, Zap } from 'lucide-react';
import { useAppSelector } from '@/store/hooks';

const HeroHighlight: React.FC = () => {
  const { accessToken, user, isHydrated } = useAppSelector((state) => state.auth);
  const profileHref = user?.role === 'admin' ? '/admin/overview' : '/donor-dashboard/profile';
  const donorCtaHref = isHydrated && accessToken ? profileHref : '/signup';

  const stats = [
    {
      icon: <Sparkles size={20} className="text-cyan-400" />,
      label: "Smart Matching",
      description: "Connect donors and requests faster"
    },
    {
      icon: <ShieldCheck size={20} className="text-emerald-400" />,
      label: "Verified Safe Donor Flow",
      description: "100% verified donors & recipients"
    },
    {
      icon: <Gauge size={20} className="text-red-400" />,
      label: "Faster Critical Matches",
      description: "Average response time: 2 minutes"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section className="relative px-4 py-12 md:py-16 lg:py-20 -mt-2">
      {/* Gradient Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-b from-red-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-t from-cyan-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* Main Content Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="group relative overflow-hidden rounded-3xl border border-slate-200/60 bg-gradient-to-br from-white/80 via-slate-50/80 to-white/60 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.08)] hover:shadow-[0_20px_64px_rgba(193,18,31,0.12)] transition-all duration-500"
        >
          {/* Animated Border Gradient */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-red-500/0 via-red-500/5 to-cyan-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Content */}
          <div className="relative px-6 md:px-10 lg:px-12 py-10 md:py-12 lg:py-14">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
              {/* Left Content */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="max-w-2xl"
              >
                {/* Badge */}
                <motion.div
                  variants={itemVariants}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-red-50 to-orange-50 border border-red-200/60 mb-6"
                >
                  <Zap size={14} className="text-red-600" />
                  <span className="text-xs font-bold tracking-widest uppercase text-red-700">Smart Emergency Routing</span>
                </motion.div>

                {/* Title */}
                <motion.h2
                  variants={itemVariants}
                  className="text-3xl md:text-4xl lg:text-5xl font-black bg-gradient-to-r from-slate-900 via-red-900 to-slate-900 bg-clip-text text-transparent leading-tight mb-4"
                >
                  Blood Donation & Recipient Matching
                </motion.h2>

                {/* Description */}
                <motion.p
                  variants={itemVariants}
                  className="text-slate-600 text-base md:text-lg leading-relaxed mb-8"
                >
                  Our platform helps prioritize urgent requests, connect compatible donors, and reduce response time for hospitals, blood banks, and local communities. Every second counts in emergencies.
                </motion.p>

                {/* CTAs */}
                <motion.div
                  variants={itemVariants}
                  className="flex flex-col sm:flex-row flex-wrap gap-4"
                >
                  <motion.div
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 140, damping: 18 }}
                  >
                    <Link
                      href={donorCtaHref}
                      className="group/btn inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold shadow-lg hover:shadow-2xl transition-all duration-500 ease-out active:scale-95"
                    >
                      Join as Donor
                      <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform duration-500" />
                    </Link>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 140, damping: 18 }}
                  >
                    <Link
                      href="/about"
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border-2 border-slate-300 hover:border-red-600 text-slate-700 hover:text-red-600 font-semibold hover:bg-red-50 shadow-sm hover:shadow-lg transition-all duration-500 ease-out"
                    >
                      Explore Workflow
                      <ArrowRight size={18} className="transition-transform duration-500" />
                    </Link>
                  </motion.div>
                </motion.div>
              </motion.div>

              {/* Right Side - Stats */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="w-full lg:w-auto grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4 lg:min-w-[320px]"
              >
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    whileHover={{ y: -6, transition: { type: "spring", stiffness: 140, damping: 18 } }}
                    className="group/stat p-5 rounded-2xl bg-gradient-to-br from-slate-50 to-white border border-slate-200/80 hover:border-red-200 hover:from-red-50/50 hover:to-white shadow-sm hover:shadow-lg transition-all duration-500 ease-out cursor-pointer"
                  >
                    <div className="flex items-start gap-4">
                      <div className="p-2.5 rounded-lg bg-gradient-to-br from-slate-100 to-slate-50 group-hover/stat:from-red-100 group-hover/stat:to-orange-50 transition-all duration-300 flex-shrink-0">
                        {stat.icon}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900 mb-1 group-hover/stat:text-red-600 transition-colors">
                          {stat.label}
                        </p>
                        <p className="text-xs text-slate-500 group-hover/stat:text-slate-600">
                          {stat.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Floating Elements */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute -top-8 -right-8 w-32 h-32 bg-gradient-to-br from-red-500/20 to-transparent rounded-full blur-2xl pointer-events-none"
        />
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute -bottom-8 -left-8 w-32 h-32 bg-gradient-to-tr from-cyan-500/20 to-transparent rounded-full blur-2xl pointer-events-none"
        />
      </div>
    </section>
  );
};

export default HeroHighlight;
