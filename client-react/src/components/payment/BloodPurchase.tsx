'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Droplet } from 'lucide-react';
import { PaymentForm } from './PaymentForm';

const BLOOD_TYPES = ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'];
const PRICE_PER_UNIT = 50; // $50 per unit

interface BloodPurchaseProps {
  recipientId?: string;
}

export const BloodPurchase: React.FC<BloodPurchaseProps> = ({ recipientId }) => {
  const [selectedBloodType, setSelectedBloodType] = useState<string>('');
  const [units, setUnits] = useState(1);
  const [showPayment, setShowPayment] = useState(false);

  const totalAmount = units * PRICE_PER_UNIT;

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

  const handlePaymentSuccess = () => {
    // Reset form
    setSelectedBloodType('');
    setUnits(1);
    setShowPayment(false);
    
    // Show success message or redirect
    alert('Blood purchase completed successfully!');
  };

  return (
    <motion.div
      className="max-w-2xl mx-auto p-6 bg-gradient-to-br from-red-50 to-white rounded-2xl shadow-lg border border-red-100"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div className="flex items-center gap-3 mb-6" variants={itemVariants}>
        <div className="p-3 bg-red-100 rounded-lg">
          <Droplet className="text-red-600" size={24} />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Order Blood</h2>
      </motion.div>

      {!showPayment ? (
        <motion.div className="space-y-6" variants={containerVariants}>
          {/* Blood Type Selection */}
          <motion.div variants={itemVariants}>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Select Blood Type
            </label>
            <div className="grid grid-cols-4 gap-3">
              {BLOOD_TYPES.map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedBloodType(type)}
                  className={`py-2 px-3 rounded-lg font-semibold transition-all ${
                    selectedBloodType === type
                      ? 'bg-red-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Units Selection */}
          <motion.div variants={itemVariants}>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Number of Units
            </label>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min="1"
                max="10"
                value={units}
                onChange={(e) => setUnits(parseInt(e.target.value))}
                className="flex-1 h-2 bg-red-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="w-16 text-center">
                <span className="text-2xl font-bold text-red-600">{units}</span>
                <p className="text-xs text-gray-600">units</p>
              </div>
            </div>
          </motion.div>

          {/* Price Summary */}
          <motion.div
            className="p-4 bg-gradient-to-r from-red-50 to-orange-50 rounded-lg border border-red-200"
            variants={itemVariants}
          >
            <div className="space-y-2">
              <div className="flex justify-between text-gray-700">
                <span>Price per unit:</span>
                <span>${PRICE_PER_UNIT.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>Number of units:</span>
                <span>{units}</span>
              </div>
              <div className="border-t border-red-200 pt-2 flex justify-between font-bold text-lg">
                <span>Total Amount:</span>
                <span className="text-red-600">${totalAmount.toFixed(2)}</span>
              </div>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div className="flex gap-4" variants={itemVariants}>
            <button
              onClick={() => setShowPayment(true)}
              disabled={!selectedBloodType}
              className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              Proceed to Payment
            </button>
          </motion.div>
        </motion.div>
      ) : (
        <motion.div variants={containerVariants}>
          <button
            onClick={() => setShowPayment(false)}
            className="text-red-600 hover:text-red-700 font-semibold mb-4 flex items-center gap-2"
          >
            ← Back to Selection
          </button>
          <PaymentForm
            amount={totalAmount}
            bloodType={selectedBloodType}
            units={units}
            paymentType="blood_purchase"
            recipientId={recipientId}
            onSuccess={handlePaymentSuccess}
          />
        </motion.div>
      )}
    </motion.div>
  );
};
