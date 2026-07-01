"use client";

import { useState } from "react";
import { Shield, Eye, EyeOff } from "lucide-react";

interface SecuritySettingsProps {
  onSubmit: (values: { currentPassword: string; newPassword: string }) => void;
  isSaving?: boolean;
}

export default function SecuritySettings({ onSubmit, isSaving = false }: SecuritySettingsProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const handleSubmit = () => {
    onSubmit({ currentPassword, newPassword });
    setCurrentPassword("");
    setNewPassword("");
  };

  return (
    <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-gray-50">
        <h2 className="text-lg font-bold text-[#1D3557] flex items-center gap-2">
          <Shield size={20} className="text-[#9F0712]" />
          Security
        </h2>
        <p className="text-sm text-gray-500 mt-1">Update your password and secure your account.</p>
      </div>
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Current Password</label>
              <div className="relative">
                    <input type={showPassword ? "text" : "password"} value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-[#1D3557] focus:ring-1 focus:ring-[#1D3557] outline-none transition-all" placeholder="••••••••" />
              </div>
          </div>
           <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">New Password</label>
              <div className="relative">
                    <input type={showPassword ? "text" : "password"} value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-[#1D3557] focus:ring-1 focus:ring-[#1D3557] outline-none transition-all" placeholder="Enter new password" />
              </div>
          </div>
        </div>
        <div className="flex items-center justify-between pt-2">
          <button 
              type="button" 
              onClick={() => setShowPassword(!showPassword)}
              className="text-sm text-gray-500 hover:text-[#1D3557] flex items-center gap-1"
          >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              {showPassword ? "Hide Password" : "Show Password"}
          </button>
          <button disabled={isSaving || !currentPassword || !newPassword} onClick={handleSubmit} className="px-6 py-2 bg-[#1D3557] text-white font-medium rounded-lg hover:bg-[#162944] transition-colors shadow-sm disabled:opacity-50">
              {isSaving ? 'Updating...' : 'Update Password'}
          </button>
        </div>
      </div>
    </section>
  );
}
