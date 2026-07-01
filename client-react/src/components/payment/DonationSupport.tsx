'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { PaymentForm } from './PaymentForm';

const DONATION_AMOUNTS = [25, 50, 100, 250, 500];

export const DonationSupport: React.FC = () => {
  const [customAmount, setCustomAmount] = useState<number | null>(null);
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [showPayment, setShowPayment] = useState(false);

  const finalAmount = customAmount || selectedAmount || 0;

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };

  const handlePaymentSuccess = (paymentId: string) => {
    setSelectedAmount(null);
    setCustomAmount(null);
    setShowPayment(false);
    alert('Thank you for your generous donation!');
  };

  return (
    <motion.div
      className="max-w-2xl mx-auto p-6 bg-gradient-to-br from-red-50 to-pink-50 rounded-2xl shadow-lg border border-red-100"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div className="flex items-center gap-3 mb-6" variants={itemVariants}>
        <div className="p-3 bg-red-100 rounded-lg">
          <Heart className="text-red-600" size={24} fill="currentColor" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Support Our Mission</h2>
      </motion.div>

      {!showPayment ? (
        <motion.div className="space-y-6" variants={containerVariants}>
          {/* Donation Info */}
          <motion.p className="text-gray-600" variants={itemVariants}>
            Your donation helps us maintain our blood donation network and ensure timely access to
            life-saving blood for those in need.
          </motion.p>

          {/* Preset Amounts */}
          <motion.div variants={itemVariants}>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Select Amount
            </label>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {DONATION_AMOUNTS.map((amount) => (
                <button
                  key={amount}
                  onClick={() => {
                    setSelectedAmount(amount);
                    setCustomAmount(null);
                  }}
                  className={`py-3 px-2 rounded-lg font-semibold transition-all text-sm ${
                    selectedAmount === amount && !customAmount
                      ? 'bg-red-600 text-white shadow-lg'
                      : 'bg-white text-gray-700 border border-gray-200 hover:border-red-300'
                  }`}
                >
                  ${amount}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Custom Amount */}
          <motion.div variants={itemVariants}>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Custom Amount (USD)
            </label>
            <input
              type="number"
              min="1"
              max="10000"
              placeholder="Enter amount"
              value={customAmount || ''}
              onChange={(e) => {
                setCustomAmount(e.target.value ? parseFloat(e.target.value) : null);
                setSelectedAmount(null);
              }}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
          </motion.div>

          {/* Impact Display */}
          {finalAmount > 0 && (
            <motion.div
              className="p-4 bg-white rounded-lg border border-red-200"
              variants={itemVariants}
            >
              <p className="text-sm text-gray-600 mb-2">Your donation of</p>
              <p className="text-3xl font-bold text-red-600 mb-3">${finalAmount.toFixed(2)}</p>
              <p className="text-sm text-gray-600">
                will help us serve those in critical need of blood transfusions.
              </p>
            </motion.div>
          )}

          {/* Action Buttons */}
          <motion.div className="flex gap-4" variants={itemVariants}>
            <button
              onClick={() => setShowPayment(true)}
              disabled={finalAmount <= 0}
              className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              Donate Now
            </button>
          </motion.div>
        </motion.div>
      ) : (
        <motion.div variants={containerVariants}>
          <button
            onClick={() => setShowPayment(false)}
            className="text-red-600 hover:text-red-700 font-semibold mb-4 flex items-center gap-2"
          >
            ← Back
          </button>
          <PaymentForm
            amount={finalAmount}
            paymentType="donation_support"
            onSuccess={handlePaymentSuccess}
          />
        </motion.div>
      )}
    </motion.div>
  );
};
