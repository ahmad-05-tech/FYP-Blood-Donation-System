"use client";

import React from 'react';
import { motion, Variants } from 'framer-motion';

import { 
  Send, 
  User, 
  Mail, 
  MessageSquare, 
  MapPin, 
  Phone, 
  HelpCircle, 
  Download, 
  History,
  MessageCircle
} from 'lucide-react'; // Exporting all necessary icons for children
import ContactForm from './ContactForm';
import ContactInfo from './ContactInfo';
import GlobalHeading from '@/components/common/GlobalHeading';

// --- Framer Motion Variants ---

// 1. Container variants for the entire section (fade in from below)
const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
      when: "beforeChildren",
      staggerChildren: 0.2, // Stagger the two main columns
    },
  },
};

// 2. Variants for the main columns (Form and Info)
const columnVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

const GetInTouch: React.FC = () => {
  return (
    <motion.div 
      className="w-full bg-gray-50 flex items-center justify-center"
      style={{ minHeight: 'calc(100vh - 4rem)' }}
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header Section */}
        <GlobalHeading
            badge="Contact Us"
            badgeIcon={MessageCircle}
            title="Get In Touch"
            description="We'd love to hear from you. Reach out to us with any questions or inquiries."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* LEFT COLUMN: Contact Form */}
          <motion.div 
            className="w-full"
            variants={columnVariants} // Column entrance animation
          >
            <ContactForm 
              // Passing down necessary icons/props, though the form itself defines most logic
              Icon={Send} 
              UserIcon={User} 
              MailIcon={Mail} 
              HelpCircleIcon={HelpCircle}
              MessageSquareIcon={MessageSquare}
            />
          </motion.div>

          {/* RIGHT COLUMN: Contact Info */}
          <motion.div 
            className="w-full flex flex-col gap-4"
            variants={columnVariants} // Column entrance animation
          >
            <ContactInfo 
              MapPinIcon={MapPin} 
              PhoneIcon={Phone} 
              MailIcon={Mail} 
              DownloadIcon={Download} 
              HistoryIcon={History} 
              HelpCircleIcon={HelpCircle} 
            />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default GetInTouch;
