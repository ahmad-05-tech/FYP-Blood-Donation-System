'use client';

/* eslint-disable react-refresh/only-export-components */

import React, { ReactNode } from 'react';
import { motion, Variants } from 'framer-motion';
import BackToHomeButton from './BackToHomeButton';

export const itemVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

export const messageVariants: Variants = {
  initial: { opacity: 0, height: 0 },
  animate: { opacity: 1, height: 'auto' },
  exit: { opacity: 0, height: 0 },
};

interface AuthCardLayoutProps {
  title: string;
  children: ReactNode;
  headerClass?: string;
  formClass?: string;
}

const AuthCardLayout: React.FC<AuthCardLayoutProps> = ({
  title,
  children,
  headerClass = '',
  formClass = '',
}) => {
  return (
    <div className="min-h-screen flex items-center justify-center py-8 px-4 sm:px-6 lg:px-8 relative bg-[radial-gradient(circle_at_10%_10%,rgba(8,177,186,0.12),transparent_36%),radial-gradient(circle_at_90%_20%,rgba(193,18,31,0.12),transparent_42%),linear-gradient(180deg,#f8fbff_0%,#eef3fb_100%)]">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-12 -left-12 h-40 w-40 rounded-full bg-cyan-300/20 blur-2xl" />
        <div className="absolute -bottom-8 -right-10 h-44 w-44 rounded-full bg-red-300/20 blur-2xl" />
      </div>
      <BackToHomeButton />
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full bg-white/90 backdrop-blur-md p-6 sm:p-8 rounded-2xl shadow-[0_16px_55px_rgba(18,48,79,0.16)] border border-white/80"
      >
        <div className={`text-center ${headerClass}`}>
          <p className="text-[11px] tracking-[0.2em] uppercase text-red-600 font-semibold">AI Powered Matching</p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900">
            {title}
          </h2>
        </div>
        <div className={`mt-6 space-y-4 ${formClass}`}>
          {children}
        </div>
      </motion.div>
    </div>
  );
};

export default AuthCardLayout;
