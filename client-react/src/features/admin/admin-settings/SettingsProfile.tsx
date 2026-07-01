"use client";

import { Shield, Mail, Phone, UserCircle2, BadgeCheck } from "lucide-react";
import { useGetMeQuery } from "@/store/features/auth/authApi";

export default function SettingsProfile() {
  const { data: profile, isLoading } = useGetMeQuery();

  const details = [
    { icon: UserCircle2, label: "Name", value: profile?.name ?? "Administrator" },
    { icon: Mail, label: "Email", value: profile?.email ?? "Loading profile..." },
    { icon: Shield, label: "Role", value: profile?.role ?? "Admin" },
    { icon: Phone, label: "Account ID", value: profile?.sub ?? "Unavailable" },
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-[#9F0712]">Account Profile</h2>
          <p className="text-sm text-gray-500 mt-1">
            Profile information is read from your authenticated account.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-emerald-50 text-emerald-700 text-sm font-medium">
          <BadgeCheck size={16} />
          {isLoading ? "Syncing" : "Live account data"}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {details.map((item) => (
          <div key={item.label} className="rounded-2xl border border-gray-100 bg-gray-50/80 p-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-gray-400 font-semibold">
              <item.icon size={14} />
              {item.label}
            </div>
            <p className="mt-3 text-base font-semibold text-gray-900 break-words">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-[#9F0712]/10 bg-[#9F0712]/5 p-4 text-sm text-gray-700">
        Account changes such as password updates are handled in the Security tab. Photo upload and
        profile edits are not exposed here because the backend does not provide a profile-update
        endpoint.
      </div>
    </div>
  );
}