"use client";

import { Bell } from "lucide-react";

interface Notifications {
  email: boolean;
  sms: boolean;
  urgentAlerts: boolean;
  promotions: boolean;
}

interface NotificationSettingsProps {
  notifications: Notifications;
  onToggle: (key: keyof Notifications) => void;
  isSaving?: boolean;
}

export default function NotificationSettings({ notifications, onToggle, isSaving = false }: NotificationSettingsProps) {
  return (
    <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-gray-50">
        <h2 className="text-lg font-bold text-[#1D3557] flex items-center gap-2">
          <Bell size={20} className="text-[#9F0712]" />
          Notifications
        </h2>
        <p className="text-sm text-gray-500 mt-1">Choose how you want to be contacted.</p>
      </div>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold text-gray-800">Email Notifications</p>
            <p className="text-xs text-gray-500">Receive updates about your account and donations.</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" checked={notifications.email} disabled={isSaving} onChange={() => onToggle('email')} className="sr-only peer" />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1D3557]"></div>
          </label>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold text-gray-800">SMS Alerts</p>
            <p className="text-xs text-gray-500">Get text messages for appointment reminders.</p>
          </div>
           <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" checked={notifications.sms} disabled={isSaving} onChange={() => onToggle('sms')} className="sr-only peer" />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1D3557]"></div>
          </label>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold text-gray-800">Urgent Blood Requests</p>
            <p className="text-xs text-gray-500">Notify me when my blood type is urgently needed nearby.</p>
          </div>
           <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" checked={notifications.urgentAlerts} disabled={isSaving} onChange={() => onToggle('urgentAlerts')} className="sr-only peer" />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#9F0712]"></div>
          </label>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold text-gray-800">Promotions</p>
            <p className="text-xs text-gray-500">Occasional campaign and awareness updates.</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" checked={notifications.promotions} disabled={isSaving} onChange={() => onToggle('promotions')} className="sr-only peer" />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1D3557]"></div>
          </label>
        </div>
      </div>
    </section>
  );
}
