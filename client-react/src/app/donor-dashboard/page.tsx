"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Calendar } from "lucide-react";
import GlobalAppointmentModal from "@/components/common/dashboard/GlobalAppointmentModal";
import GlobalSummaryStats from "@/components/common/dashboard/GlobalSummaryStats";
import GlobalDashboardHeader from "@/components/common/dashboard/GlobalDashboardHeader";
import RecentActivity from "@/features/donor-dashboard/donor-overview/RecentActivity";
import DonorEligibilityChart from "@/features/donor-dashboard/donor-overview/DonorEligibilityChart";
import DonorReadinessChart from "@/features/donor-dashboard/donor-overview/DonorReadinessChart";
import UrgentRequestCard from "@/features/donor-dashboard/donor-overview/UrgentRequestCard";
import { useGetDonorDashboardQuery } from "@/store/features/donor/donorApi";
import { useAppSelector } from "@/store/hooks";

export default function DonorDashboard() {
  const { user } = useAppSelector((state) => state.auth);
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const { data: dashboard, isLoading } = useGetDonorDashboardQuery();

  const donorProfile = dashboard?.donorProfile ?? null;
  const donorName = dashboard?.welcomeName ?? user?.name ?? "Donor";

  if (isLoading) {
    return (
      <div className="min-h-[40vh] grid place-items-center">
        <p className="text-gray-500 animate-pulse">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <GlobalAppointmentModal 
        isOpen={isScheduleModalOpen} 
        onClose={() => setIsScheduleModalOpen(false)} 
        title="Schedule Donation"
        onAppointmentScheduled={() => {
          // Data is refreshed by RTK Query invalidation in appointment flows.
        }}
      />
      {/* Welcome Section */}
      <GlobalDashboardHeader 
        title={<>Welcome back, <span className="text-[#9F0712]">{donorName}!</span></>}
        description="Here's what's happening with your journey."
        action={
          <button 
            onClick={() => setIsScheduleModalOpen(true)}
            disabled={!donorProfile}
            className="px-6 py-2.5 bg-gradient-to-r from-[#9F0712] to-[#8a0610] hover:from-[#8a0610] hover:to-[#7a050a] text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all flex items-center gap-2"
          >
            <Calendar size={18} />
            Schedule Donation
          </button>
        }
      />

      {!donorProfile && (
        <div className="rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 to-yellow-50 px-5 py-4 text-amber-900 flex items-center justify-between gap-4">
          <div>
            <p className="font-bold mb-1">Complete your donor profile</p>
            <p className="text-sm text-amber-800">Add your blood group, city, and donation details to unlock full dashboard insights.</p>
          </div>
          <Link
            href="/donor-dashboard/profile"
            className="shrink-0 px-4 py-2 rounded-lg bg-[#1D3557] text-white text-sm font-semibold hover:bg-[#162944] transition-colors"
          >
            Complete Profile
          </Link>
        </div>
      )}

      {/* Stats Grid */}
      <GlobalSummaryStats 
        stats={dashboard?.stats ?? []} 
        progress={dashboard?.progress} 
        className="mb-2"
      />

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <DonorEligibilityChart data={dashboard?.eligibilityChart ?? []} hasLastDonation={Boolean(donorProfile?.lastDonation)} />
        <DonorReadinessChart
          data={dashboard?.readinessChart ?? []}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <RecentActivity items={dashboard?.recentActivity ?? []} />

        {/* Urgent Requests Widget */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#1D3557]">Matched Requests</h2>
            <span className="px-3 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-lg border border-red-200">
              {donorProfile?.city ?? "Nearby"}
            </span>
          </div>

          <div className="space-y-4">
            {dashboard && dashboard.matchedRequests.length > 0 ? (
              dashboard.matchedRequests.map((req) => (
                <UrgentRequestCard key={req.id} request={req} />
              ))
            ) : (
              <div className="rounded-2xl border border-dashed border-gray-200 bg-white p-6 text-sm text-gray-500">
                Complete your donor profile to see personalized request matches near you.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
