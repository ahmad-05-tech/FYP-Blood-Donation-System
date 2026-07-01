'use client';

import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import type { SerializedError } from '@reduxjs/toolkit';
import AuthCardLayout, { itemVariants, messageVariants } from '@/components/common/AuthCardLayout';
import { useLoginMutation, useLazyGetMeQuery } from '@/store/features/auth/authApi';
import { setUser } from '@/store/features/auth/authSlice';
import { useAppDispatch } from '@/store/hooks';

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

const LoginPage: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [login, { isLoading: isLoginLoading }] = useLoginMutation();
  const [getMe] = useLazyGetMeQuery();
  const nextPath = searchParams.get('next');
  const redirectPath =
    nextPath && nextPath.startsWith('/') && !nextPath.startsWith('//')
      ? nextPath
      : '/';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      const msg = 'Please fill in all fields';
      setError(msg);
      toast.error(msg);
      return;
    }

    try {
      await login({ email: email.toLowerCase(), password }).unwrap();

      try {
        const profile = await getMe().unwrap();
        dispatch(setUser(profile));
      } catch {
        // Login succeeds even if profile fetch fails.
      }

      toast.success('Login Successful!');
      setEmail('');
      setPassword('');
      setIsSubmitted(true);
      setError('');
      setTimeout(() => {
        setIsSubmitted(false);
        router.push(redirectPath);
      }, 1200);
    } catch (apiError) {
      const msg = getErrorMessage(apiError as FetchBaseQueryError | SerializedError);
      setError(msg);
      toast.error(msg);
    }
  };

  const handleInput = (setter: React.Dispatch<React.SetStateAction<string>>) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setter(e.target.value);
    if (error) setError('');
  };
  
  const baseInputClass = "w-full pl-9 pr-9 py-2.5 bg-white border border-gray-300 rounded-md text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition-all text-sm";
  const buttonClass = isSubmitted ? 'bg-green-600 hover:bg-green-700 cursor-default' : 'bg-red-600 hover:bg-red-700';
  const disabled = isSubmitted || isLoginLoading;

  return (
    <AuthCardLayout title="Join The Movement">
        <motion.form onSubmit={handleSubmit} className="space-y-4">
          
            <AnimatePresence>
                {error && (
                <motion.div variants={messageVariants} initial="initial" animate="animate" exit="exit" className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-md text-xs overflow-hidden">
                    <p className="font-medium">{error}</p>
                </motion.div>
                )}
            </AnimatePresence>

            {/* Email Field */}
            <motion.div variants={itemVariants} className="space-y-1.5">
                <label className="block text-sm font-semibold text-gray-900">Email Address</label>
                <div className="relative group">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"><Mail size={16} /></div>
                    <input type="email" value={email} onChange={handleInput(setEmail)} placeholder="Enter your email" className={baseInputClass} required disabled={disabled} />
                </div>
            </motion.div>

            {/* Password Field */}
            <motion.div variants={itemVariants} className="space-y-1.5">
                <label className="block text-sm font-semibold text-gray-900">Password</label>
                <div className="relative">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"><Lock size={16} /></div>
                    <input type={showPassword ? "text" : "password"} value={password} onChange={handleInput(setPassword)} placeholder="Enter your password" className={baseInputClass} required disabled={disabled} />
            <motion.button type="button" onClick={() => setShowPassword(p => !p)} whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.85 }} transition={{ type: "spring", stiffness: 140, damping: 18 }} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-red-600 transition-colors duration-500" disabled={disabled}>
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </motion.button>
                </div>
            </motion.div>



            <motion.button type="submit" variants={itemVariants} whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }} transition={{ type: "spring", stiffness: 140, damping: 18 }} className={`w-full ${buttonClass} text-white text-sm md:text-base font-medium py-2.5 rounded-md shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-500 ease-out mt-2`} disabled={disabled}>
              {isSubmitted ? 'Login Successful! ✓' : isLoginLoading ? 'Logging in...' : 'Login'}
            </motion.button>

            <motion.div variants={itemVariants} className="text-center mt-3 text-gray-900">
                <span className="text-xs md:text-sm">Don&apos;t have an account? </span>
                <Link href="/signup" className="text-xs md:text-sm font-bold hover:underline text-red-600">Sign Up</Link>
            </motion.div>

        </motion.form>
    </AuthCardLayout>
  );
};

export default LoginPage;
