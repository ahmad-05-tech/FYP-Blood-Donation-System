"use client";

import { useState } from "react";
import { User, Settings, Shield } from "lucide-react";
import GlobalDashboardHeader from "@/components/common/dashboard/GlobalDashboardHeader";
import SettingsProfile from "@/features/admin/admin-settings/SettingsProfile";
import SettingsSystem from "@/features/admin/admin-settings/SettingsSystem";
import SettingsSecurity from "@/features/admin/admin-settings/SettingsSecurity";

const tabs = [
  { id: "profile", label: "Profile", icon: User },
  { id: "system", label: "System Control", icon: Settings },
  { id: "security", label: "Security", icon: Shield },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <div className="space-y-6">
      <GlobalDashboardHeader 
        title="Admin Settings"
        description="Manage your account and application preferences"
      />

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar Tabs */}
        <div className="lg:w-64 shrink-0">
          <div className="bg-white rounded-xl border border-gray-200 p-2 shadow-sm">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-[#9F0712] text-white"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <tab.icon size={18} />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          {activeTab === "profile" && <SettingsProfile />}
          {activeTab === "system" && <SettingsSystem />}
          {activeTab === "security" && <SettingsSecurity />}
        </div>
      </div>
    </div>
  );
}
