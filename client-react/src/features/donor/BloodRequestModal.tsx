'use client';
import React, { useState } from 'react';
import { FaXmark, FaDroplet, FaHospital, FaLocationDot, FaPhone, FaTriangleExclamation, FaCircleCheck } from 'react-icons/fa6';
import { toast } from 'sonner';
import { useAppSelector } from '@/store/hooks';
import { useCreateDonorRequestMutation } from '@/store/features/donor/donorApi';
import type { Donor } from './types';

interface BloodRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  donor: Donor;
}

export default function BloodRequestModal({ isOpen, onClose, donor }: BloodRequestModalProps) {
  const { user, accessToken } = useAppSelector((state) => state.auth);
  const [createDonorRequest, { isLoading }] = useCreateDonorRequestMutation();

  type RequestUrgency = 'Moderate' | 'High' | 'Critical';

  type BloodRequestForm = {
    patientName: string;
    hospital: string;
    location: string;
    city: string;
    bloodGroup: string;
    units: number;
    urgency: RequestUrgency;
    contact: string;
    distanceKm: number;
  };

  const [formData, setFormData] = useState<BloodRequestForm>({
    patientName: user?.name || '',
    hospital: '',
    location: '',
    city: '',
    bloodGroup: donor?.bloodGroup || 'O+',
    units: 1,
    urgency: 'High',
    contact: '',
    distanceKm: 1.5,
  });

  const [step, setStep] = useState<'form' | 'payment' | 'success'>('form');
  const [requestId, setRequestId] = useState<string>('');

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'units' || name === 'distanceKm' ? parseFloat(value) : value,
    });
  };

  const validateForm = (): string | null => {
    if (!formData.patientName?.trim()) return 'Patient name is required';
    if (!formData.hospital?.trim()) return 'Hospital name is required';
    if (!formData.location?.trim()) return 'Location is required';
    if (!formData.city?.trim()) return 'City is required';
    if (!formData.contact?.trim()) return 'Contact number is required';
    if (formData.units < 1) return 'Units must be at least 1';
    if (formData.distanceKm < 0.1) return 'Distance must be at least 0.1 km';
    return null;
  };

  const handleSubmit = async (e: React.FormEvent | React.MouseEvent) => {
    e.preventDefault();

    const validationError = validateForm();
    if (validationError) {
      toast.error(validationError);
      return;
    }

    try {
      // For paid donors, defer request creation until payment confirmation.
      if (donor?.status === 'Paid') {
        setStep('payment');
        setTimeout(() => {
          redirectToStripePayment();
        }, 600);
        return;
      }

      const response = (await createDonorRequest(formData as any).unwrap()) as { _id: string };
      setRequestId(response._id);
      setStep('success');
      toast.success('Blood request created successfully!');
    } catch (error: any) {
      const errorMessage =
        error?.data?.message ||
        (Array.isArray(error?.data?.message)
          ? error.data.message.join(', ')
          : 'Failed to create blood request');
      toast.error(errorMessage);
    }
  };

  const redirectToStripePayment = async () => {
    try {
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

      // Call payment API to create payment intent
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await fetch(`${apiUrl}/api/payments/create-intent`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken ?? ''}`,
        },
        body: JSON.stringify({
          amount: donor.serviceFee ?? 50,
          currency: 'usd',
          paymentType: 'blood_purchase',
          bloodType: donor.bloodGroup,
          units: formData.units,
          recipientId: donor._id,
          metadata: {
            donorId: donor._id,
            donorName: donor.name,
          },
        }),
      });

      if (!response.ok) {
        throw new Error(
          await readApiError(response, 'Failed to create payment intent'),
        );
      }

      const data = await response.json();
      const { clientSecret, paymentIntentId } = data.data;

      const pendingRequestPayload = encodeURIComponent(
        JSON.stringify({
          patientName: formData.patientName,
          hospital: formData.hospital,
          location: formData.location,
          city: formData.city,
          bloodGroup: formData.bloodGroup,
          units: formData.units,
          urgency: formData.urgency,
          contact: formData.contact,
          distanceKm: formData.distanceKm,
        }),
      );

      const params = new URLSearchParams({
        clientSecret,
        paymentIntentId,
        amount: String(donor.serviceFee ?? 50),
        requestPayload: pendingRequestPayload,
      });

      window.location.href = `/payment/checkout?${params.toString()}`;
    } catch (error) {
      console.error('Payment error:', error);
      toast.error(
        error instanceof Error
          ? error.message
          : 'Failed to process payment. Please try again.',
      );
      setStep('form');
    }
  };

  const handleClose = () => {
    if (step === 'success' || step === 'payment') {
      setStep('form');
      setRequestId('');
      setFormData({
        patientName: user?.name || '',
        hospital: '',
        location: '',
        city: '',
        bloodGroup: donor?.bloodGroup || 'O+',
        units: 1,
        urgency: 'High',
        contact: '',
        distanceKm: 1.5,
      });
    }
    onClose();
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={handleClose} />

        <div className="relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
          {/* Header */}
          <div className="bg-linear-to-r from-red-500 to-red-600 p-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <FaDroplet className="text-white" size={20} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Blood Request</h2>
                <p className="text-white/80 text-xs">Requesting from {donor?.name}</p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="p-2 hover:bg-white/20 rounded-full transition-colors"
            >
              <FaXmark className="text-white" size={20} />
            </button>
          </div>

          {/* Body */}
          <div className="overflow-y-auto flex-1 p-6">
            {step === 'form' && (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Donor Info Alert */}
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex gap-3">
                  <FaTriangleExclamation className="text-blue-600 flex-shrink-0 mt-0.5" size={18} />
                  <div>
                    <p className="text-sm font-bold text-blue-900">
                      {donor?.status === 'Paid'
                        ? `Service Fee: $${donor?.serviceFee ?? 50}`
                        : 'Free Donation'}
                    </p>
                    <p className="text-xs text-blue-700 mt-1">
                      {donor?.status === 'Paid'
                        ? 'You will be redirected to Stripe for payment after creating the request.'
                        : 'No payment required. The donor has made this service free.'}
                    </p>
                  </div>
                </div>

                {/* Patient Information Section */}
                <div>
                  <h3 className="text-sm font-bold text-[#1D3557] mb-4">Patient Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-2">Patient Name *</label>
                      <input
                        type="text"
                        name="patientName"
                        value={formData.patientName}
                        onChange={handleChange}
                        placeholder="Enter patient name"
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-2">Contact Number *</label>
                      <input
                        type="tel"
                        name="contact"
                        value={formData.contact}
                        onChange={handleChange}
                        placeholder="Enter contact number"
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition"
                      />
                    </div>
                  </div>
                </div>

                {/* Hospital & Location Section */}
                <div>
                  <h3 className="text-sm font-bold text-[#1D3557] mb-4 flex items-center gap-2">
                    <FaHospital size={16} className="text-red-600" />
                    Hospital & Location
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold text-gray-600 mb-2">Hospital Name *</label>
                      <input
                        type="text"
                        name="hospital"
                        value={formData.hospital}
                        onChange={handleChange}
                        placeholder="Enter hospital name"
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-2">Location/Address *</label>
                      <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="Enter location"
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-2">City *</label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        placeholder="Enter city"
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-2">Distance (km)</label>
                      <input
                        type="number"
                        name="distanceKm"
                        value={formData.distanceKm}
                        onChange={handleChange}
                        min="0.1"
                        step="0.1"
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition"
                      />
                    </div>
                  </div>
                </div>

                {/* Blood Request Details Section */}
                <div>
                  <h3 className="text-sm font-bold text-[#1D3557] mb-4 flex items-center gap-2">
                    <FaDroplet size={16} className="text-red-600" />
                    Blood Request Details
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-2">Blood Group *</label>
                      <select
                        name="bloodGroup"
                        value={formData.bloodGroup}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition"
                      >
                        <option value="A+">A+</option>
                        <option value="A-">A-</option>
                        <option value="B+">B+</option>
                        <option value="B-">B-</option>
                        <option value="AB+">AB+</option>
                        <option value="AB-">AB-</option>
                        <option value="O+">O+</option>
                        <option value="O-">O-</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-2">Units *</label>
                      <input
                        type="number"
                        name="units"
                        value={formData.units}
                        onChange={handleChange}
                        min="1"
                        max="10"
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-2">Urgency *</label>
                      <select
                        name="urgency"
                        value={formData.urgency}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition"
                      >
                        <option value="Moderate">Moderate</option>
                        <option value="High">High</option>
                        <option value="Critical">Critical</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Urgency Badge */}
                {formData.urgency && (
                  <div
                    className={`p-3 rounded-lg text-sm font-bold ${
                      formData.urgency === 'Critical'
                        ? 'bg-red-100 text-red-700'
                        : formData.urgency === 'High'
                          ? 'bg-orange-100 text-orange-700'
                          : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    ⚠️ {formData.urgency} Priority Request
                  </div>
                )}
              </form>
            )}

            {step === 'payment' && (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 animate-pulse">
                  <FaDroplet className="text-blue-600" size={32} />
                </div>
                <h3 className="text-xl font-bold text-[#1D3557] mb-2">Processing Payment</h3>
                <p className="text-gray-600 text-sm mb-6">Redirecting to Stripe payment gateway...</p>
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-red-600 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-red-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-2 h-2 bg-red-600 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                </div>
              </div>
            )}

            {step === 'success' && (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <FaCircleCheck className="text-green-600" size={32} />
                </div>
                <h3 className="text-xl font-bold text-[#1D3557] mb-2">Request Created Successfully!</h3>
                <p className="text-gray-600 text-sm mb-2">Your blood request has been created.</p>
                <p className="text-gray-600 text-sm mb-6">Request ID: <span className="font-bold text-[#1D3557]">{requestId}</span></p>
                <p className="text-xs text-gray-500">
                  Donors matching your blood type will be notified. You will receive updates via email.
                </p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="bg-gray-50 border-t border-gray-200 p-6 flex gap-3">
            {step === 'form' && (
              <>
                <button
                  onClick={handleClose}
                  className="flex-1 px-4 py-3 bg-gray-200 text-gray-700 font-bold rounded-lg hover:bg-gray-300 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={isLoading}
                  className="flex-1 px-4 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Creating...
                    </>
                  ) : (
                    <>
                      <FaDroplet size={16} />
                      {donor?.status === 'Paid' ? 'Pay & Create Request' : 'Create Request'}
                    </>
                  )}
                </button>
              </>
            )}

            {(step === 'success' || step === 'payment') && (
              <button
                onClick={handleClose}
                className="w-full px-4 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition"
              >
                Close
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
