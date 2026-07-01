'use client';

import { useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import { PaymentForm } from '@/components/payment/PaymentForm';
import { StripeProvider } from '@/components/payment/StripeProvider';
import { useCreateDonorRequestMutation } from '@/store/features/donor/donorApi';
import type { CreateBloodRequestInput } from '@/store/features/donor/donor.types';

export default function PaymentCheckoutPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const clientSecret = searchParams.get('clientSecret');
  const paymentIntentId = searchParams.get('paymentIntentId');
  const amountParam = searchParams.get('amount');
  const requestPayloadParam = searchParams.get('requestPayload');
  const [createDonorRequest] = useCreateDonorRequestMutation();

  const amount = useMemo(() => {
    const parsed = Number(amountParam ?? '0');
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  }, [amountParam]);

  const isReady = Boolean(clientSecret && paymentIntentId && amount > 0);

  const pendingRequestPayload = useMemo<CreateBloodRequestInput | null>(() => {
    if (!requestPayloadParam) {
      return null;
    }

    try {
      const parsed = JSON.parse(decodeURIComponent(requestPayloadParam));
      if (!parsed || typeof parsed !== 'object') {
        return null;
      }

      return parsed as CreateBloodRequestInput;
    } catch {
      return null;
    }
  }, [requestPayloadParam]);

  const handleSuccess = async () => {
    try {
      if (pendingRequestPayload) {
        const created = (await createDonorRequest(pendingRequestPayload).unwrap()) as {
          _id?: string;
        };
        toast.success('Payment successful and blood request created.');
        if (created?._id) {
          navigate('/donor-dashboard/requests');
          return;
        }
      } else {
        toast.success('Payment completed successfully.');
      }

      navigate('/donor');
    } catch (error: unknown) {
      const errorData = error && typeof error === 'object' ? (error as { data?: { message?: string | string[] } }) : null;
      const message =
        errorData?.data?.message ||
        (Array.isArray(errorData?.data?.message)
          ? errorData.data.message.join(', ')
          : 'Payment succeeded, but request creation failed. Please contact support with your payment reference.');
      toast.error(message);
    }
  };

  const handleError = (message: string) => {
    toast.error(message || 'Payment failed. Please try again.');
  };

  return (
    <section className="min-h-[70vh] bg-gradient-to-b from-red-50 via-white to-white px-4 py-12">
      <div className="mx-auto w-full max-w-xl rounded-2xl border border-red-100 bg-white p-6 shadow-xl">
        <h1 className="mb-2 text-2xl font-bold text-gray-900">Complete Your Payment</h1>
        <p className="mb-6 text-sm text-gray-600">
          Your payment is secured by Stripe. Please verify your card details before confirming.
        </p>

        {!isReady ? (
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-700">
            Missing payment information. Please return to donor request and start payment again.
          </div>
        ) : (
          <StripeProvider>
            <PaymentForm
              amount={amount}
              paymentType="blood_purchase"
              initialClientSecret={clientSecret ?? undefined}
              initialPaymentIntentId={paymentIntentId ?? undefined}
              onSuccess={handleSuccess}
              onError={handleError}
            />
          </StripeProvider>
        )}
      </div>
    </section>
  );
}
