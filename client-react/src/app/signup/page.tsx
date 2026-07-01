'use client';

import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, User } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import type { SerializedError } from '@reduxjs/toolkit';
import AuthCardLayout, { itemVariants, messageVariants } from '@/components/common/AuthCardLayout';
import { useSendOtpMutation } from '@/store/features/auth/authApi';
import { setPendingSignup } from '@/store/features/auth/pendingSignup';

type ApiErrorData = {
  message?: string | string[];
};

function getErrorMessage(error: FetchBaseQueryError | SerializedError | undefined): string {
  if (!error) {
    return 'Something went wrong. Please try again.';
  }

  if ('status' in error) {
    const data = error.data as ApiErrorData | undefined;

    if (Array.isArray(data?.message)) {
      return data.message[0] ?? 'Request failed';
    }

    if (typeof data?.message === 'string') {
      return data.message;
    }

    return `Request failed (${String(error.status)})`;
  }

  return error.message ?? 'Something went wrong. Please try again.';
}

const SignupPage: React.FC = () => {
  const router = useRouter();
  const [showPwd, setShowPwd] = useState<boolean>(false);
  const [showConfirmPwd, setShowConfirmPwd] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [sendOtp, { isLoading: isSendingOtp }] = useSendOtpMutation();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      const msg = 'Please fill in all fields';
      setError(msg);
      toast.error(msg);
      return;
    }
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

    if (!passwordRegex.test(formData.password)) {
      const msg =
        "Password must be at least 8 characters long and contain at least 1 uppercase letter, 1 lowercase letter, 1 number, and 1 symbol.";
      setError(msg);
      toast.error(msg);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      const msg = "Passwords don't match!";
      setError(msg);
      toast.error(msg);
      return;
    }
    try {
      const normalizedEmail = formData.email.toLowerCase();
      const res = await sendOtp({ email: normalizedEmail }).unwrap();

      setPendingSignup({
        name: formData.name,
        email: normalizedEmail,
        password: formData.password,
      });

      toast.success(res.message ?? 'OTP sent successfully');
      setIsSubmitted(true);
      setError('');

      setTimeout(() => {
        setIsSubmitted(false);
        router.push(`/verify-otp?email=${encodeURIComponent(normalizedEmail)}`);
      }, 800);
    } catch (apiError) {
      const msg = getErrorMessage(apiError as FetchBaseQueryError | SerializedError);
      setError(msg);
      toast.error(msg);
    }
  };

  const baseInputClass = "w-full pl-8 pr-8 py-2 bg-white border border-gray-300 rounded-md text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition-all text-xs";
  const buttonClass = isSubmitted ? 'bg-green-600 hover:bg-green-700 cursor-default' : 'bg-red-600 hover:bg-red-700';
  const disabled = isSubmitted || isSendingOtp;

  return (
    <AuthCardLayout title="Create Hope Today" headerClass="py-2" formClass="p-2 md:p-4 space-y-2">
      <form onSubmit={handleSubmit} className="space-y-2">
        <AnimatePresence>
          {error && (
            <motion.div key="error" variants={messageVariants} initial="initial" animate="animate" exit="exit" className="bg-red-50 border border-red-200 text-red-700 px-3 py-1.5 rounded-md text-xs overflow-hidden">
              <p className="font-medium">{error}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Full Name Field */}
        <motion.div variants={itemVariants} className="space-y-1">
          <label className="block text-xs font-semibold text-gray-900">Full Name</label>
          <div className="relative group">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"><User size={14} /></div>
            <input name="name" type="text" value={formData.name} onChange={handleChange} placeholder="Enter your full name" className={baseInputClass} required disabled={disabled} />
          </div>
        </motion.div>

        {/* Email Field */}
        <motion.div variants={itemVariants} className="space-y-1">
          <label className="block text-xs font-semibold text-gray-900">Email Address</label>
          <div className="relative group">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"><Mail size={14} /></div>
            <input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Enter your email" className={baseInputClass} required disabled={disabled} />
          </div>
        </motion.div>

        {/* Password Field */}
        <motion.div variants={itemVariants} className="space-y-1">
          <label className="block text-xs font-semibold text-gray-900">Password</label>
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"><Lock size={14} /></div>
            <input name="password" type={showPwd ? "text" : "password"} value={formData.password} onChange={handleChange} placeholder="Enter your password" className={baseInputClass} required disabled={disabled} />
            <motion.button type="button" onClick={() => setShowPwd(p => !p)} whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.85 }} transition={{ type: "spring", stiffness: 140, damping: 18 }} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-red-600 transition-colors duration-500" disabled={disabled}>
              {showPwd ? <EyeOff size={14} /> : <Eye size={14} />}
            </motion.button>
          </div>
        </motion.div>

        {/* Confirm Password Field */}
        <motion.div variants={itemVariants} className="space-y-1">
          <label className="block text-xs font-semibold text-gray-900">Confirm Password</label>
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"><Lock size={14} /></div>
            <input name="confirmPassword" type={showConfirmPwd ? "text" : "password"} value={formData.confirmPassword} onChange={handleChange} placeholder="Confirm your password" className={baseInputClass} required disabled={disabled} />
            <motion.button type="button" onClick={() => setShowConfirmPwd(p => !p)} whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.85 }} transition={{ type: "spring", stiffness: 140, damping: 18 }} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-red-600 transition-colors duration-500" disabled={disabled}>
              {showConfirmPwd ? <EyeOff size={14} /> : <Eye size={14} />}
            </motion.button>
          </div>
        </motion.div>

        {/* Sign Up Button */}
        <motion.button type="submit" variants={itemVariants} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} className={`w-full ${buttonClass} text-white text-xs md:text-sm font-medium py-2 rounded-md shadow-md hover:shadow-lg transition-all duration-300 mt-2`} disabled={disabled}>
          {isSubmitted ? 'Redirecting to OTP... ✓' : isSendingOtp ? 'Sending OTP...' : 'Continue to Verification'}
        </motion.button>

        <motion.p variants={itemVariants} className="text-[11px] text-gray-600 text-center leading-relaxed">
          We will send a secure OTP to your email. Account creation completes on the verification screen.
        </motion.p>

        {/* Login Link */}
        <motion.div variants={itemVariants} className="text-center mt-2 text-gray-900">
          <span className="text-xs">Already have an account? </span>
          <Link href="/login" className="text-xs font-bold hover:underline text-red-600">Login</Link>
        </motion.div>
      </form>
    </AuthCardLayout>
  );
};

export default SignupPage;
