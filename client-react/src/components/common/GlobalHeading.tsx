"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface GlobalHeadingProps {
  badge?: string;
  badgeIcon?: LucideIcon;
  title: React.ReactNode;
  description?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
  theme?: 'light' | 'dark';
  titleClassName?: string;
  descriptionClassName?: string;
}

const GlobalHeading: React.FC<GlobalHeadingProps> = ({ 
  badge, 
  badgeIcon: BadgeIcon, 
  title, 
  description, 
  align = 'center',
  className = '',
  theme = 'light',
  titleClassName = '',
  descriptionClassName = ''
}) => {
  const alignClass = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  }[align];

  const titleColor = theme === 'light' ? 'text-slate-900' : 'text-white';
  const descColor = theme === 'light' ? 'text-slate-500' : 'text-white/70';
  const badgeStyle = theme === 'light' 
    ? 'text-red-600 bg-red-50/50 border-red-100' 
    : 'text-red-400 bg-red-900/20 border-red-800/30';

  return (
    <div className={`w-full flex flex-col ${alignClass} ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`flex flex-col ${alignClass} max-w-3xl relative`}
      >
        {/* Decorative Element */}
        {align === 'center' && (
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-24 h-24 bg-red-500/5 blur-3xl rounded-full pointer-events-none" />
        )}

        {badge && (
          <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase mb-6 border ${badgeStyle} shadow-sm backdrop-blur-sm`}>
            {BadgeIcon && <BadgeIcon className="w-3 h-3" />}
            {badge}
          </span>
        )}
        
        <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight ${titleColor} mb-5 ${titleClassName} relative`}>
          {title}
          {/* Underline Decoration */}
          <span className={`absolute -bottom-2 ${align === 'center' ? 'left-1/2 -translate-x-1/2' : 'left-0'} w-12 h-1 rounded-full bg-linear-to-r from-red-500 to-red-600 opacity-80`} />
        </h2>
        
        {description && (
          <p className={`text-lg leading-relaxed ${descColor} ${descriptionClassName} pt-2`}>
            {description}
          </p>
        )}
      </motion.div>
    </div>
  );
};

export default GlobalHeading;
