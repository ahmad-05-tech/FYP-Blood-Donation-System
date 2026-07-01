"use client";

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Link } from 'react-router-dom';
import { LucideIcon } from 'lucide-react';
import { publicConfig } from '@/lib/publicConfig';

// 4. Variants for the main cards (Info Cards) - for internal stagger
const cardContainerVariants: Variants = {
  visible: {
    transition: {
      delayChildren: 0.1,
      staggerChildren: 0.1,
    },
  },
};

// 3. Variants for staggered items (list items)
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
};


interface ContactInfoProps {
  MapPinIcon: LucideIcon;
  PhoneIcon: LucideIcon;
  MailIcon: LucideIcon;
  DownloadIcon: LucideIcon;
  HistoryIcon: LucideIcon;
  HelpCircleIcon: LucideIcon;
}

const ContactInfo: React.FC<ContactInfoProps> = ({ MapPinIcon, PhoneIcon, MailIcon, DownloadIcon, HistoryIcon, HelpCircleIcon }) => {
  return (
    <>
      {/* Contact Info Card */}
      <motion.div 
        className="bg-white rounded-xl shadow-lg border border-slate-100 p-5 h-full"
        variants={cardContainerVariants} // Stagger container for internal list items
      >
        <motion.h3 
          className="font-bold text-[#1e1e1e] text-base mb-5"
          variants={itemVariants}
        >
          Contact Information
        </motion.h3>

        <div className="space-y-5">
          {/* Email Item (Animated Item 1) */}
          <motion.div className="flex gap-4 items-start" variants={itemVariants}>
            <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center shrink-0 text-red-600">
              <MailIcon size={16} />
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-sm mb-1">Email</h4>
              <p className="text-slate-500 text-sm">{publicConfig.contact.supportEmail}</p>
              <p className="text-slate-400 text-xs mt-1">{publicConfig.contact.responseSla}</p>
            </div>
          </motion.div>

          {/* Phone Item (Animated Item 2) */}
          <motion.div className="flex gap-4 items-start" variants={itemVariants}>
            <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center shrink-0 text-red-600">
              <PhoneIcon size={16} />
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-sm mb-1">Phone</h4>
              <p className="text-slate-500 text-sm">{publicConfig.contact.supportPhone}</p>
              <p className="text-slate-400 text-xs mt-1">{publicConfig.contact.officeHours}</p>
            </div>
          </motion.div>

          {/* Office Item (Animated Item 3) */}
          <motion.div className="flex gap-4 items-start" variants={itemVariants}>
            <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center shrink-0 text-red-600">
              <MapPinIcon size={16} />
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-sm mb-1">Office</h4>
              <p className="text-slate-500 text-sm">{publicConfig.contact.officeAddress}</p>
              <p className="text-slate-400 text-xs mt-1">Visit by appointment only</p>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Quick Support Card */}
      <motion.div 
        className="bg-white rounded-xl shadow-lg border border-slate-100 p-5 h-full"
        variants={cardContainerVariants} // Stagger container for internal list items
      >
        <motion.div 
          className="flex items-center gap-3 mb-5"
          variants={itemVariants} // Card title animation
        >
          <div className="w-5 h-5 rounded-full bg-red-600 text-white flex items-center justify-center text-xs font-bold">?</div>
          <h3 className="font-bold text-[#1e1e1e] text-base">Quick Support</h3>
        </motion.div>

        <div className="space-y-4">
          {/* Receipts (Animated Item 4) */}
          <motion.div variants={itemVariants} whileHover={{ x: 5 }}>
            <Link to={publicConfig.links.receiptsUrl} className="flex gap-4 group items-center p-2 rounded-lg hover:bg-red-50 transition-colors cursor-pointer">
              <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center shrink-0 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all">
                <DownloadIcon size={16} />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 text-sm group-hover:text-red-600 transition-colors">Download Receipts</h4>
                <p className="text-slate-500 text-xs">Access your donation records</p>
              </div>
            </Link>
          </motion.div>

          {/* History (Animated Item 5) */}
          <motion.div variants={itemVariants} whileHover={{ x: 5 }}>
            <Link to={publicConfig.links.historyFaqUrl} className="flex gap-4 group items-center p-2 rounded-lg hover:bg-red-50 transition-colors cursor-pointer">
              <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center shrink-0 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all">
                <HistoryIcon size={16} />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 text-sm group-hover:text-red-600 transition-colors">Donation History / FAQs</h4>
                <p className="text-slate-500 text-xs">View your contributions and common questions</p>
              </div>
            </Link>
          </motion.div>

          {/* Help (Animated Item 6) */}
          <motion.div variants={itemVariants} whileHover={{ x: 5 }}>
            <Link to={publicConfig.links.supportHelpUrl} className="flex gap-4 group items-center p-2 rounded-lg hover:bg-red-50 transition-colors cursor-pointer">
              <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center shrink-0 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all">
                <HelpCircleIcon size={16} />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 text-sm group-hover:text-red-600 transition-colors">Need Help? Visit FAQs</h4>
                <p className="text-slate-500 text-xs">Find answers to common questions</p>
              </div>
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </>
  );
};

export default ContactInfo;
