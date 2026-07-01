'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { MailCheck, ShieldCheck, RotateCcw } from 'lucide-react';
import { toast } from 'react-hot-toast';
import type { SerializedError } from '@reduxjs/toolkit';
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import AuthCardLayout, { itemVariants, messageVariants } from '@/components/common/AuthCardLayout';
import { useLazyGetMeQuery, useSendOtpMutation, useSignupMutation, useVerifyOtpMutation } from '@/store/features/auth/authApi';
import { setUser } from '@/store/features/auth/authSlice';
import { clearPendingSignup, getPendingSignup } from '@/store/features/auth/pendingSignup';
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

const VerifyOtpPage: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();

  const emailFromQuery = useMemo(() => searchParams.get('email')?.toLowerCase() ?? '', [searchParams]);
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const pendingSignup = getPendingSignup();
  const pendingExists =
    Boolean(pendingSignup) &&
    Boolean(emailFromQuery) &&
    pendingSignup?.email.toLowerCase() === emailFromQuery;
  const sessionError = pendingExists
    ? ''
    : 'Signup session expired. Please fill the signup form again.';

  const [verifyOtp, { isLoading: isVerifying }] = useVerifyOtpMutation();
  const [sendOtp, { isLoading: isResending }] = useSendOtpMutation();
  const [signup, { isLoading: isSigningUp }] = useSignupMutation();
  const [getMe] = useLazyGetMeQuery();

  const handleResend = async () => {
    const pending = pendingSignup;
    if (!pending) {
      const msg = 'Signup session expired. Please sign up again.';
      setError(msg);
      toast.error(msg);
      return;
    }

    try {
      const res = await sendOtp({ email: pending.email.toLowerCase() }).unwrap();
      toast.success(res.message ?? 'OTP resent successfully');
      setError('');
    } catch (apiError) {
      const msg = getErrorMessage(apiError as FetchBaseQueryError | SerializedError);
      setError(msg);
      toast.error(msg);
    }
  };

  const handleVerifyAndCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const pending = pendingSignup;

    if (!pending) {
      const msg = 'Signup session expired. Please sign up again.';
      setError(msg);
      toast.error(msg);
      return;
    }

    if (otp.length !== 6) {
      const msg = 'Enter a valid 6-digit OTP';
      setError(msg);
      toast.error(msg);
      return;
    }

    try {
      await verifyOtp({ email: pending.email.toLowerCase(), otp }).unwrap();
      await signup(pending).unwrap();

      try {
        const profile = await getMe().unwrap();
        dispatch(setUser(profile));
      } catch {
        // Account creation stays successful even if profile fetch fails.
      }

      clearPendingSignup();
      setIsSubmitted(true);
      setError('');
      toast.success('Email verified and account created successfully!');

      setTimeout(() => {
        router.push('/');
      }, 1100);
    } catch (apiError) {
      const msg = getErrorMessage(apiError as FetchBaseQueryError | SerializedError);
      setError(msg);
      toast.error(msg);
    }
  };

  const disabled = isVerifying || isSigningUp || isSubmitted;
  const shownError = error || sessionError;

  return (
    <AuthCardLayout title="Verify Your Email" headerClass="py-2" formClass="p-2 md:p-4 space-y-3">
      <motion.div variants={itemVariants} className="rounded-lg border border-red-100 bg-red-50/60 p-3">
        <p className="text-xs text-gray-700 flex items-center gap-2">
          <MailCheck size={14} className="text-red-600" />
          We sent a verification code to <span className="font-semibold text-gray-900">{emailFromQuery || 'your email'}</span>
        </p>
      </motion.div>

      <form onSubmit={handleVerifyAndCreate} className="space-y-3">
        <AnimatePresence>
          {shownError && (
            <motion.div key="error" variants={messageVariants} initial="initial" animate="animate" exit="exit" className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-md text-xs overflow-hidden">
              <p className="font-medium">{shownError}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div variants={itemVariants} className="space-y-1">
          <label className="block text-xs font-semibold text-gray-900">6-Digit OTP</label>
          <input
            type="text"
            value={otp}
            onChange={(e) => {
              setOtp(e.target.value.replace(/[^0-9]/g, '').slice(0, 6));
              if (error) setError('');
            }}
            placeholder="Enter code"
            maxLength={6}
            className="w-full px-3 py-2 text-center tracking-[0.45em] bg-white border border-gray-300 rounded-md text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition-all text-sm"
            disabled={!pendingExists || disabled}
          />
        </motion.div>

        <motion.button
          type="submit"
          variants={itemVariants}
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 140, damping: 18 }}
          className="w-full bg-red-600 hover:bg-red-700 text-white text-sm font-medium py-2.5 rounded-md shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-500 ease-out disabled:opacity-60"
          disabled={!pendingExists || disabled}
        >
          {isSubmitted ? 'Account Created! ✓' : isVerifying || isSigningUp ? 'Verifying...' : 'Verify & Create Account'}
        </motion.button>

        <motion.button
          type="button"
          onClick={handleResend}
          variants={itemVariants}
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 140, damping: 18 }}
          className="w-full inline-flex items-center justify-center gap-2 bg-gray-900 hover:bg-black text-white text-xs font-medium py-2 rounded-md shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-500 ease-out disabled:opacity-60"
          disabled={!pendingExists || isResending || disabled}
        >
          <RotateCcw size={14} />
          {isResending ? 'Resending OTP...' : 'Resend OTP'}
        </motion.button>

        <motion.div variants={itemVariants} className="text-center text-gray-900">
          <span className="text-xs">Need to edit details? </span>
          <Link href="/signup" className="text-xs font-bold hover:underline text-red-600">Back to Signup</Link>
        </motion.div>
      </form>
    </AuthCardLayout>
  );
};

export default VerifyOtpPage;
