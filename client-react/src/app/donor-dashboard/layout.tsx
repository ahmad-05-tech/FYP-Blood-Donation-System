"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import GlobalSidebar from "@/components/common/dashboard/GlobalSidebar";
import GlobalTopbar from "@/components/common/dashboard/GlobalTopbar";
import { DONOR_MENU_ITEMS } from "@/components/common/dashboard/navigation";
import { User, Settings, LogOut } from "lucide-react";
import { useLogoutMutation } from "@/store/features/auth/authApi";
import { clearCredentials } from "@/store/features/auth/authSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useGetDonorRequestsQuery, useGetMyDonorProfileQuery } from "@/store/features/donor/donorApi";
import { Outlet } from "react-router-dom";

export default function DonorLayout() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { accessToken, user } = useAppSelector((state) => state.auth);
  const [logout] = useLogoutMutation();
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const { data: donorProfileData } = useGetMyDonorProfileQuery(undefined, {
    skip: !accessToken,
  });
  const { data: donorRequestsData } = useGetDonorRequestsQuery(undefined, {
    skip: !accessToken,
  });

  const handleLogout = async () => {
    try {
      await logout().unwrap();
    } catch {
      // Continue with local cleanup even if backend logout fails.
    }

    dispatch(clearCredentials());
    router.replace("/login");
  };

  const initials = user?.name
    ? user.name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)
    : 'DN';

  const donorProfile = {
    name: user?.name ?? donorProfileData?.name ?? 'Donor',
    initials,
    avatarUrl: donorProfileData?.image,
    email: user?.email ?? '',
    subtext: (
      <>
        Blood Donor
      </>
    ),
  };

  const donorDropdownItems = [
    { label: "Profile", href: "/donor-dashboard/profile", icon: User },
    { label: "Settings", href: "/donor-dashboard/settings", icon: Settings },
    { 
      label: "Logout", 
      variant: "danger" as const,
      icon: LogOut,
      onClick: handleLogout
    },
  ];

  const notifications = (donorRequestsData?.requests ?? []).slice(0, 5).map((request) => ({
    id: String(request.id),
    title: `${request.bloodGroup} needed at ${request.hospital}`,
    subtitle: `${request.location} • ${request.urgency} urgency`,
    time: request.postedTime,
    href: "/donor-dashboard/requests",
  }));

  return (
    <div className="flex min-h-screen bg-gray-50">
      
      {/* Sidebar */}
      <GlobalSidebar 
        open={open} 
        setOpen={setOpen} 
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        menuItems={DONOR_MENU_ITEMS}
        portalName="Donor Portal"
        showHelpSection={true}
      />

      {/* Main Content */}
      <div className={`flex flex-col flex-1 transition-all duration-300 ${collapsed ? 'lg:ml-20' : 'lg:ml-72'}`}>
        
        {/* Topbar */}
        <GlobalTopbar 
          onMenuClick={() => setOpen(true)} 
          collapsed={collapsed}
          userProfile={donorProfile}
          dropdownItems={donorDropdownItems}
          notifications={notifications}
        />

        {/* Page Content */}
        <main className="mt-16 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>

      </div>
    </div>
  );
}
