"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquarePlus, Plus } from 'lucide-react';
import AddReviewModal from './AddReviewModal';

const ShareExperienceCard = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="bg-white rounded-xl sm:rounded-2xl shadow-md sm:shadow-lg p-6 sm:p-8 border border-red-100 relative h-full flex flex-col items-center justify-center text-center mx-4"
      >
        <div className="bg-red-50 p-4 rounded-full mb-6">
          <MessageSquarePlus className="w-8 h-8 text-red-600" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Share Your Experience</h3>
        <p className="text-gray-600 mb-8">
          Your story can inspire others to donate life. Tell us about your donation journey.
        </p>
        <motion.button 
          onClick={() => setIsModalOpen(true)}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 140, damping: 18 }}
          className="bg-red-600 text-white px-8 py-3 rounded-full font-bold hover:bg-red-700 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-500 ease-out flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Add Review
        </motion.button>
      </motion.div>

      <AddReviewModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

export default ShareExperienceCard;
