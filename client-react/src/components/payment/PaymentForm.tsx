'use client';

import React, { useState } from 'react';
import { useAppSelector } from '@/store/hooks';
import {
  useStripe,
  useElements,
  CardElement,
} from '@stripe/react-stripe-js';
import { Loader, AlertCircle, CheckCircle } from 'lucide-react';

interface PaymentFormProps {
  amount: number;
  bloodType?: string;
  units?: number;
  recipientId?: string;
  paymentType: 'blood_purchase' | 'donation_support' | 'campaign';
  initialClientSecret?: string;
  initialPaymentIntentId?: string;
  onSuccess?: (paymentId: string) => void;
  onError?: (error: string) => void;
}

export const PaymentForm: React.FC<PaymentFormProps> = ({
  amount,
  bloodType,
  units,
  recipientId,
  paymentType,
  initialClientSecret,
  initialPaymentIntentId,
  onSuccess,
  onError,
}) => {
  const stripe = useStripe();
  const elements = useElements();
  const accessToken = useAppSelector((state) => state.auth.accessToken);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [clientSecret, setClientSecret] = useState<string | null>(initialClientSecret ?? null);
  const [paymentIntentId, setPaymentIntentId] = useState<string | null>(initialPaymentIntentId ?? null);

  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  const readApiError = async (response: Response, fallback: string) => {
    try {
      const payload = await response.json();
      if (Array.isArray(payload?.message)) {
        return payload.message.join(', ');
      }
      if (typeof payload?.message === 'string') {
        return payload.message;
      }
      if (typeof payload?.error === 'string') {
        return payload.error;
      }
      return fallback;
    } catch {
      return fallback;
    }
  };

  const handleCreateIntent = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`${apiUrl}/api/payments/create-intent`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken ?? ''}`,
        },
        body: JSON.stringify({
          amount,
          currency: 'usd',
          paymentType,
          bloodType,
          units,
          recipientId,
        }),
      });

      if (!response.ok) {
        throw new Error(
          await readApiError(response, 'Failed to create payment intent'),
        );
      }

      const data = await response.json();
      if (data.success) {
        setClientSecret(data.data.clientSecret);
        setPaymentIntentId(data.data.paymentIntentId);
      } else {
        setError('Failed to create payment intent');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements || !clientSecret) {
      setError('Stripe not loaded or payment intent not created');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const cardElement = elements.getElement(CardElement);

      if (!cardElement) {
        throw new Error('Card element not found');
      }

      const { error: confirmError, paymentIntent } = await stripe.confirmCardPayment(
        clientSecret,
        {
          payment_method: {
            card: cardElement,
            billing_details: {},
          },
        },
      );

      if (confirmError) {
        setError(confirmError.message || 'Payment failed');
        if (onError) onError(confirmError.message || 'Payment failed');
      } else if (paymentIntent?.status === 'succeeded') {
        const resolvedPaymentMethodId =
          typeof paymentIntent.payment_method === 'string'
            ? paymentIntent.payment_method
            : paymentIntent.payment_method?.id;

        if (!paymentIntentId || !resolvedPaymentMethodId) {
          throw new Error('Missing payment reference after Stripe confirmation');
        }

        const confirmResponse = await fetch(`${apiUrl}/api/payments/confirm`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken ?? ''}`,
          },
          body: JSON.stringify({
            paymentIntentId,
            paymentMethodId: resolvedPaymentMethodId,
            metadata: {
              source: 'web_checkout',
            },
          }),
        });

        if (!confirmResponse.ok) {
          throw new Error(
            await readApiError(
              confirmResponse,
              'Payment was processed, but server confirmation failed',
            ),
          );
        }

        const confirmed = await confirmResponse.json();
        setSuccess(true);
        const savedPaymentId = confirmed?.data?._id ?? paymentIntentId;
        if (onSuccess) onSuccess(savedPaymentId);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      if (onError) onError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="p-6 bg-green-50 border border-green-200 rounded-lg">
        <div className="flex items-center gap-3 text-green-700">
          <CheckCircle size={24} />
          <div>
            <h3 className="font-semibold">Payment Successful!</h3>
            <p className="text-sm text-green-600">Your payment has been processed successfully.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {!clientSecret ? (
        <button
          type="button"
          onClick={handleCreateIntent}
          disabled={loading}
          className="w-full px-4 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {loading && <Loader size={20} className="animate-spin" />}
          Prepare Payment
        </button>
      ) : (
        <>
          <div className="p-4 border border-gray-300 rounded-lg bg-white">
            <CardElement
              options={{
                style: {
                  base: {
                    fontSize: '16px',
                    color: '#424770',
                    '::placeholder': {
                      color: '#aab7c4',
                    },
                  },
                  invalid: {
                    color: '#9e2146',
                  },
                },
              }}
            />
          </div>

          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
              <AlertCircle size={20} className="text-red-600" />
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}

          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-600">Amount:</span>
              <span className="font-semibold text-lg">${amount.toFixed(2)}</span>
            </div>
            {bloodType && (
              <div className="flex justify-between items-center text-sm text-gray-600">
                <span>Blood Type:</span>
                <span>{bloodType}</span>
              </div>
            )}
            {units && (
              <div className="flex justify-between items-center text-sm text-gray-600">
                <span>Units:</span>
                <span>{units}</span>
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={!stripe || loading}
            className="w-full px-4 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading && <Loader size={20} className="animate-spin" />}
            {loading ? 'Processing...' : `Pay $${amount.toFixed(2)}`}
          </button>
        </>
      )}
    </form>
  );
};
