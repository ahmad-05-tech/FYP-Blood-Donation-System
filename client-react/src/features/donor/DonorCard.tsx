'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FaStar, FaLocationDot, FaDroplet, FaXmark, FaPhone, FaEnvelope, FaClock, FaCheck, FaCity, FaPlus } from 'react-icons/fa6';
import { useAppSelector } from '@/store/hooks';
import { useInitiateChat } from '@/hooks/useInitiateChat';
import { Donor } from './types';
import BloodRequestModal from './BloodRequestModal';

interface DonorCardProps {
  donor: Donor;
}

const DonorCard: React.FC<DonorCardProps> = ({ donor }) => {
  const router = useRouter();
  const { accessToken, isHydrated } = useAppSelector((state) => state.auth);
  const [showModal, setShowModal] = useState(false);
  const [showBloodRequestModal, setShowBloodRequestModal] = useState(false);
  const [isInitiatingChat, setIsInitiatingChat] = useState(false);
  const { initiateChat } = useInitiateChat();
  
  // Logic: Negative blood groups are considered rare
  const isRare = donor?.bloodGroup?.includes('-');

  const handleAddRequest = () => {
    if (!isHydrated) {
      return;
    }

    if (!accessToken) {
      router.push(`/login?next=${encodeURIComponent('/donor')}`);
      return;
    }

    // Show blood request modal instead of redirecting
    setShowModal(false);
    setShowBloodRequestModal(true);
  };

  const handleMessage = async () => {
    setIsInitiatingChat(true);
    try {
      const result = await initiateChat({
        participantId: donor._id,
        participantName: donor.name,
        participantEmail: donor.email,
      });

      if (result.success) {
        setShowModal(false);
      } else {
        console.error('Failed to initiate chat:', result.error);
        // If not authenticated, user will be redirected by the hook
      }
    } catch (error) {
      console.error('Error initiating chat:', error);
    } finally {
      setIsInitiatingChat(false);
    }
  };

  return (
    <>
    <div 
      className="group bg-white rounded-xl shadow-sm hover:shadow-2xl border border-gray-100 p-6 transition-all duration-500 relative flex flex-col items-center cursor-pointer" 
      onClick={() => setShowModal(true)}
    >
      {/* Rare Label */}
      {isRare && (
        <div className="absolute top-5 left-5 bg-orange-100 text-orange-700 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">
          Rare Group
        </div>
      )}

      {/* Status Badge */}
      <div className={`absolute top-5 right-5 px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
        donor?.status === 'Free' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
      }`}>
        {donor?.status || 'Active'}
      </div>

      {/* Profile Image */}
      <div className="relative mb-6 mt-4">
        <img
          src={donor?.image || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=150'}
          alt={donor?.name || 'Donor'}
          className="w-24 h-24 rounded-4xl object-cover ring-4 ring-gray-50 group-hover:ring-red-50 transition-all"
        />
        <div className="absolute -bottom-2 -right-2 bg-red-600 text-white p-2 rounded-xl shadow-lg border-4 border-white">
          <FaDroplet size={14} />
        </div>
      </div>

      <h3 className="text-2xl font-black text-[#1D3557] mb-1 text-center">{donor?.name || 'Anonymous Donor'}</h3>
      <div className="flex items-center gap-1 text-gray-400 text-sm mb-6">
        <FaLocationDot className="text-red-500" />
        {donor?.city || donor?.location || 'Location Not Provided'}
      </div>

      {/* Blood Group & Rating Section */}
      <div className="w-full bg-linear-to-br from-gray-50 to-white border border-gray-100 rounded-3xl p-4 mb-6 flex items-center justify-between">
        <div className="text-center grow">
          <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-1">Group</p>
          <p className="text-3xl font-black text-red-600 leading-none">
            {donor?.bloodGroup || 'N/A'}
          </p>
        </div>
        
        <div className="h-10 w-px bg-gray-200"></div>
        
        <div className="text-center grow">
          <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-1">Rating</p>
          <div className="flex justify-center items-center text-yellow-400 gap-1">
            <FaStar size={12} /> 
            <span className="text-sm font-bold text-[#1D3557]">{donor?.rating || '5'}.0</span>
          </div>
        </div>
      </div>

      <button className="w-full bg-[#1D3557] cursor-pointer hover:bg-red-600 text-white font-bold py-3 rounded-xl transition-all shadow-xl shadow-blue-900/10 flex items-center justify-center gap-2 active:scale-95">
        View Profile
      </button>
    </div>

    {/* Modal */}
    {showModal && (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div 
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          onClick={() => setShowModal(false)}
        />
        <div className="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-hidden flex flex-col">
          {/* Modal Header with Gradient */}
          <div className="bg-linear-to-r from-[#1D3557] to-[#2a4a73] p-6 pt-10 relative">
            <button 
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
            >
              <FaXmark className="text-white cursor-pointer"  />
            </button>

            <div className="flex items-center gap-5">
              <div className="relative">
                <img
                  src={donor?.image || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=150'}
                  alt={donor?.name || 'Donor'}
                  className="w-20 h-20 rounded-2xl object-cover ring-4 ring-white/30"
                />
                <div className="absolute -bottom-2 -right-2 bg-red-600 text-white p-2 rounded-xl shadow-lg border-3 border-white">
                  <FaDroplet size={12} />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-black text-white">{donor?.name || 'Anonymous Donor'}</h3>
                <div className="flex items-center gap-2 text-white/70 text-sm mt-1">
                  <FaCity className="text-red-400" size={12} />
                  {donor?.city || 'City Not Provided'}
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <span className={`px-3 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                    donor?.status === 'Free' ? 'bg-green-500/20 text-green-400' : 'bg-blue-500/20 text-blue-400'
                  }`}>
                    {donor?.status || 'Active'}
                  </span>
                  {isRare && (
                    <span className="px-3 py-0.5 rounded-full text-[10px] font-bold uppercase bg-orange-500/20 text-orange-400">
                      Rare
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Modal Body - Scrollable */}
          <div className="overflow-y-auto flex-1 p-6">
            {/* Location Section */}
            <div className="bg-gray-50 rounded-2xl p-4 mb-4">
              <h4 className="text-sm font-bold text-[#1D3557] mb-3 flex items-center gap-2">
                <FaLocationDot className="text-red-500" size={14} />
                Location Details
              </h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <FaCity className="text-gray-400" size={14} />
                  <span className="font-medium">City:</span> {donor?.city || 'N/A'}
                </div>
                <div className="flex items-start gap-2 text-sm text-gray-600">
                  <FaLocationDot className="text-gray-400 mt-0.5" size={14} />
                  <div>
                    <span className="font-medium">Address:</span> {donor?.location || 'N/A'}
                  </div>
                </div>
              </div>
            </div>

            {/* Donor Info Cards */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-linear-to-br from-red-50 to-red-100/50 border border-red-100 rounded-2xl p-4 text-center">
                <p className="text-[10px] font-bold uppercase text-red-400 tracking-widest mb-1">Blood Group</p>
                <p className="text-2xl font-black text-red-600">{donor?.bloodGroup || 'N/A'}</p>
              </div>
              <div className="bg-linear-to-br from-blue-50 to-blue-100/50 border border-blue-100 rounded-2xl p-4 text-center">
                <p className="text-[10px] font-bold uppercase text-blue-400 tracking-widest mb-1">Donation Type</p>
                <p className="text-lg font-bold text-[#1D3557]">{donor?.type || 'N/A'}</p>
              </div>
              <div className="bg-linear-to-br from-yellow-50 to-yellow-100/50 border border-yellow-100 rounded-2xl p-4 text-center">
                <p className="text-[10px] font-bold uppercase text-yellow-500 tracking-widest mb-1">Rating</p>
                <div className="flex items-center justify-center gap-1">
                  <FaStar className="text-yellow-400" size={14} />
                  <span className="text-lg font-bold text-[#1D3557]">{donor?.rating || '5'}.0</span>
                </div>
              </div>
              <div className="bg-linear-to-br from-green-50 to-green-100/50 border border-green-100 rounded-2xl p-4 text-center">
                <p className="text-[10px] font-bold uppercase text-green-500 tracking-widest mb-1">Availability</p>
                <p className="text-lg font-bold text-green-600">Available</p>
              </div>
            </div>

            {/* Contact Information */}
            <div className="bg-gray-50 rounded-2xl p-4 mb-4">
              <h4 className="text-sm font-bold text-[#1D3557] mb-3 flex items-center gap-2">
                <FaPhone className="text-red-500" size={14} />
                Contact Information
              </h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <FaPhone className="text-gray-400" size={14} />
                  <span className="font-medium">Phone:</span> 
                  <a href={`tel:${donor?.phone}`} className="text-blue-600 hover:underline">{donor?.phone || 'N/A'}</a>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <FaEnvelope className="text-gray-400" size={14} />
                  <span className="font-medium">Email:</span> 
                  <a href={`mailto:${donor?.email}`} className="text-blue-600 hover:underline truncate">{donor?.email || 'N/A'}</a>
                </div>
              </div>
            </div>

            {/* Price for Paid Donors */}
            {donor?.status === 'Paid' && (
              <div className="bg-linear-to-r from-red-500 to-red-600 rounded-2xl p-5 mb-4 text-center shadow-lg shadow-red-500/20">
                <p className="text-white/80 text-xs font-medium mb-1">Service Fee</p>
                <p className="text-5xl font-black text-white">${donor?.serviceFee ?? 50}</p>
                <p className="text-white/70 text-xs mt-1">One-time donation processing fee</p>
              </div>
            )}

            {/* Free Donor Message */}
            {donor?.status === 'Free' && (
              <div className="bg-linear-to-r from-green-500 to-emerald-600 rounded-2xl p-4 mb-4 text-center shadow-lg shadow-green-500/20">
                <div className="flex items-center justify-center gap-2 text-white">
                  <FaCheck className="text-white" size={16} />
                  <span className="font-bold">Free Donation - No Charges</span>
                </div>
                <p className="text-white/70 text-xs mt-1">This donor offers free donations to help those in need</p>
              </div>
            )}

            {/* Features List */}
            <div className="bg-gray-50 rounded-2xl p-4 mb-4">
              <h4 className="text-sm font-bold text-[#1D3557] mb-3">What to expect</h4>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-gray-600">
                  <FaCheck className="text-green-500" size={12} />
                  <span>Verified donor profile</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-600">
                  <FaCheck className="text-green-500" size={12} />
                  <span>Medical screening completed</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-600">
                  <FaCheck className="text-green-500" size={12} />
                  <span>Quick response within hours</span>
                </li>
              </ul>
            </div>

            {/* Response Time */}
            <div className="flex items-center justify-center gap-2 text-gray-400 text-xs">
              <FaClock size={12} />
              <span>Average response time: 1-2 hours</span>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="p-4 border-t border-gray-100 bg-gray-50">
            <div className="flex gap-3">
              <button
                onClick={handleAddRequest}
                className="flex-1 bg-[#1D3557] hover:bg-red-600 text-white font-bold py-3 rounded-xl cursor-pointer transition-all shadow-lg flex items-center justify-center gap-2 active:scale-95"
              >
                <FaPlus size={14} />
                Add Request
              </button>
              <button
                onClick={handleMessage}
                disabled={isInitiatingChat}
                className="flex-1 bg-white border-2 border-gray-200 hover:border-red-200 hover:bg-red-50 text-[#1D3557] font-bold py-3 rounded-xl cursor-pointer transition-all shadow-lg flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <FaEnvelope size={14} />
                {isInitiatingChat ? 'Loading...' : 'Message'}
              </button>
            </div>
          </div>
        </div>
      </div>
    )}

    {/* Blood Request Modal */}
    <BloodRequestModal 
      isOpen={showBloodRequestModal} 
      onClose={() => setShowBloodRequestModal(false)} 
      donor={donor} 
    />
    </>
  );
};

export default DonorCard;
