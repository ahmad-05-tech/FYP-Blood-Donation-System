"use client";

import { Mail, Phone, MapPin, Camera } from "lucide-react";

interface Profile {
  fullName: string;
  email: string;
  image?: string;
  phone: string;
  address: string;
  city?: string;
  bloodType: string;
  donationType?: string;
  availability: boolean;
  lastDonation: string;
}

interface ProfileSidebarProps {
  profile: Profile;
  isEditing: boolean;
}

export default function ProfileSidebar({ profile, isEditing }: ProfileSidebarProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-6 lg:sticky lg:top-24 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto scrollbar-minimal transition-all duration-300">
      <div className="text-center">
        <div className="relative inline-block mb-4">
          {profile.image ? (
            <img
              src={profile.image}
              alt={profile.fullName || "Donor"}
              className="w-24 h-24 rounded-full object-cover border border-gray-200 mx-auto"
            />
          ) : (
            <div className="w-24 h-24 rounded-full bg-[#1D3557] text-white flex items-center justify-center text-2xl font-bold mx-auto">
              {profile.fullName.split(' ').map(n => n[0]).join('')}
            </div>
          )}
          {isEditing && (
            <button className="absolute bottom-0 right-0 p-1.5 bg-white text-[#1D3557] rounded-full shadow-md border border-gray-100 hover:bg-gray-50 transition-all">
              <Camera size={14} />
            </button>
          )}
        </div>
        <h2 className="text-lg font-bold text-[#1D3557]">{profile.fullName}</h2>
        <p className="text-sm text-gray-500">{profile.bloodType} Donor</p>
      </div>

      <div className="space-y-4 pt-4 border-t border-gray-50">
        <div className="flex items-center gap-3 text-sm">
          <Mail size={16} className="text-gray-400" />
          <span className="text-gray-600 truncate">{profile.email}</span>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <Phone size={16} className="text-gray-400" />
          <span className="text-gray-600">{profile.phone}</span>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <MapPin size={16} className="text-gray-400" />
          <span className="text-gray-600">{profile.address}</span>
        </div>
      </div>
    </div>
  );
}
