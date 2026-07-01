"use client";
import { useMemo } from 'react';
import { AlertCircle, CheckCircle, Droplet, Info, UserPlus } from "lucide-react";
import BloodDonationChart from "@/features/admin/admin-overview/BloodDonationChart";
import BloodDemandChart from "@/features/admin/admin-overview/BloodDemandChart";
import RecentActivity from "@/features/admin/admin-overview/RecentActivity";
import QuickActions from "@/features/admin/admin-overview/QuickActions";
import GlobalSummaryStats from "@/components/common/dashboard/GlobalSummaryStats";
import GlobalDashboardHeader from "@/components/common/dashboard/GlobalDashboardHeader";
import { useGetAdminDashboardQuery, useGetAdminInventoryQuery, useGetAdminNotificationsQuery } from "@/store/features/admin/adminApi";

export default function DashboardPage() {
  const { data: dashboardData } = useGetAdminDashboardQuery();
  const { data: notificationsData } = useGetAdminNotificationsQuery();
  const { data: inventoryData } = useGetAdminInventoryQuery();
  
  const stats = useMemo(() => {
    const pending = dashboardData?.stats.pendingRequests ?? 0;
    const totalDonors = dashboardData?.stats.totalDonors ?? 0;

    return [
      { 
        label: "Total Donors", 
        value: totalDonors.toString(), 
        badge: { text: "Live total", type: "success" as const } 
      },
      { 
        label: "Total Requests", 
        value: dashboardData?.stats.totalRequests?.toString() ?? "0", 
        badge: { text: "Live total", type: "success" as const } 
      },
      { 
        label: "Pending Requests", 
        value: dashboardData?.stats.pendingRequests?.toString() ?? "0", 
        badge: { text: `${pending} open`, type: "warning" as const } 
      },
      { 
        label: "Available Units", 
        value: dashboardData?.stats.availableUnits?.toString() ?? "0", 
        badge: { text: "Live inventory", type: "success" as const } 
      }
    ];
  }, [dashboardData]);

  const progressValue = useMemo(() => {
    const pending = dashboardData?.stats.pendingRequests ?? 0;
    const totalRequests = dashboardData?.stats.totalRequests ?? 0;
    return totalRequests > 0 ? Math.max(0, Math.min(100, Math.round(((totalRequests - pending) / totalRequests) * 100))) : 0;
  }, [dashboardData]);

  const donationChartData = useMemo(
    () =>
      (dashboardData?.chartData?.donations ?? []).map((point) => ({
        month: new Date(point.date).toLocaleDateString(undefined, { month: "short" }),
        donations: point.count,
        requests:
          dashboardData?.chartData?.requests?.find((requestPoint) => requestPoint.date === point.date)?.count ??
          point.requests ??
          0,
      })),
    [dashboardData],
  );

  const bloodTypeData = useMemo(() => {
    const inventory = inventoryData?.inventory ?? [];
    const totalAvailable = inventory.reduce((sum, item) => sum + item.available, 0);
    const palette = ["#1D3557", "#2a4a73", "#DC2626", "#EF4444", "#059669", "#10B981", "#7C3AED", "#8B5CF6"];

    const defaultBloodTypes = ["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"];
    const useInventory = inventory.length > 0 && totalAvailable > 0;
    const sourceBloodTypes = useInventory ? inventory.map((item) => item.bloodType) : defaultBloodTypes;

    const sourceValues = useInventory
      ? inventory.map((item) => item.available)
      : (dashboardData?.chartData?.demand ?? []).map((item) => item.needed);

    const fallbackTotal = sourceValues.reduce((sum, value) => sum + value, 0);

    return sourceBloodTypes.map((bloodType, index) => {
      const rawValue = sourceValues[index] ?? 0;

      return {
        name: bloodType,
        value: fallbackTotal > 0 ? Math.round((rawValue / fallbackTotal) * 100) : 0,
        color: palette[index % palette.length],
      };
    });
  }, [inventoryData, dashboardData]);

  const recentActivities = useMemo(() => {
    const iconByType = {
      info: Info,
      success: CheckCircle,
      warning: AlertCircle,
      error: Droplet,
    } as const;

    return (notificationsData?.notifications ?? []).map((notification) => ({
      id: notification.id,
      icon: iconByType[notification.type] ?? UserPlus,
      text: notification.message || notification.title,
      time: new Date(notification.createdAt).toLocaleString(),
    }));
  }, [notificationsData]);

  return (
    <div className="space-y-6">
      <GlobalDashboardHeader 
        title="Dashboard Overview"
        description="Welcome back! Here's your blood donation summary."
      />

      <GlobalSummaryStats 
        stats={stats} 
        progress={{ label: "Request Fulfillment", value: progressValue }} 
        className="mb-6"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BloodDonationChart data={donationChartData} />
        <BloodDemandChart bloodTypeData={bloodTypeData} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentActivity activities={recentActivities} />
        <QuickActions />
      </div>
    </div>
  );
}
