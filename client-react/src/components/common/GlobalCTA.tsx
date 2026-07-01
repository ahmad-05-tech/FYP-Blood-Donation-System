"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Heart } from 'lucide-react';
import { useAppSelector } from '@/store/hooks';

interface GlobalCTAProps {
  title: string;
  highlightText?: string;
  description: string;
  buttonText: string;
  buttonLink: string;
  className?: string;
  onButtonClick?: () => void;
}

const GlobalCTA: React.FC<GlobalCTAProps> = ({ 
  title, 
  highlightText, 
  description, 
  buttonText, 
  buttonLink, 
  className = "",
  onButtonClick
}) => {
  const { accessToken, user, isHydrated } = useAppSelector((state) => state.auth);
  const profileHref = user?.role === 'admin' ? '/admin/overview' : '/donor-dashboard/profile';
  const resolvedButtonLink =
    isHydrated && accessToken && (buttonLink === '/login' || buttonLink === '/signup')
      ? profileHref
      : buttonLink;

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
        delay: 0.1,
        when: "beforeChildren" as const,
        staggerChildren: 0.1
      }
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className={`w-full max-w-7xl flex flex-col items-center gap-4 z-10 mx-auto mb-4 px-4 ${className}`}> 
      <motion.div
        className="w-full max-w-4xl relative overflow-hidden group rounded-2xl"
        variants={cardVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {/* Background Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-red-600/90 via-red-600/80 to-red-700/90 opacity-95 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
              opacity: [0.1, 0.3, 0.1]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-32 -left-32 w-80 h-80 bg-white/10 rounded-full blur-3xl"
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.3, 1],
              rotate: [0, -90, 0],
              opacity: [0.1, 0.2, 0.1]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-40 -right-40 w-96 h-96 bg-white/5 rounded-full blur-3xl"
          />
        </div>

        {/* Animated Border */}
        <div className="absolute inset-0 rounded-4xl bg-gradient-to-r from-white/30 via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

        {/* Content */}
        <div className="relative px-4 md:px-8 py-3 md:py-4 lg:py-5 text-center">
          <div className="max-w-3xl mx-auto flex flex-col items-center gap-3">
            
            {/* Decorative Icon */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30"
            >
              <Heart size={24} className="text-white" />
            </motion.div>

            {/* Title */}
            <motion.h2 
              className="text-2xl md:text-3xl lg:text-4xl font-black text-white leading-tight"
              variants={itemVariants}
            >
              {title} {' '}
              <span className="text-yellow-200 drop-shadow-lg">
                {highlightText}
              </span>
            </motion.h2>

            {/* Description */}
            <motion.p 
              className="text-white/90 text-sm md:text-base max-w-2xl leading-relaxed"
              variants={itemVariants}
            >
              {description}
            </motion.p>

            {/* Button */}
            {buttonText && (
              <motion.div
                variants={itemVariants}
                className="mt-1"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <Link
                  href={resolvedButtonLink}
                  onClick={onButtonClick ? (e) => { e.preventDefault(); onButtonClick(); } : undefined}
                  className="inline-flex items-center justify-center gap-2 px-6 md:px-8 py-2 md:py-3 text-sm md:text-base font-bold text-red-600 bg-white hover:bg-yellow-50 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform group/btn"
                >
                  {buttonText}
                  <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            )}

            {/* Bottom Stats */}
            <motion.div
              variants={itemVariants}
              className="mt-2 pt-2 border-t border-white/20 flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4"
            >
              {[
                { number: "50K+", label: "Active Donors" },
                { number: "100K+", label: "Lives Touched" },
                { number: "24/7", label: "Emergency Support" }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <p className="text-lg md:text-xl font-black text-yellow-200 mb-1">{stat.number}</p>
                  <p className="text-xs md:text-sm text-white/80">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default GlobalCTA;
