"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import GlobalSidebar from "@/components/common/dashboard/GlobalSidebar";
import GlobalTopbar from "@/components/common/dashboard/GlobalTopbar";
import { ADMIN_MENU_ITEMS } from "@/components/common/dashboard/navigation";
import { LogOut, User, Settings } from "lucide-react";
import { useLogoutMutation } from "@/store/features/auth/authApi";
import { useGetAdminNotificationsQuery } from "@/store/features/admin/adminApi";
import { clearCredentials } from "@/store/features/auth/authSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { Outlet } from "react-router-dom";

export default function AdminLayout() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const [logout] = useLogoutMutation();
  const { data: notificationsData } = useGetAdminNotificationsQuery();
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const handleSignOut = async () => {
    try {
      await logout().unwrap();
    } catch {
      // Continue with local cleanup even if backend logout fails.
    }

    dispatch(clearCredentials());
    router.replace("/login");
  };

  // Get notifications for display
  const notificationsList = useMemo(() => {
    if (!notificationsData?.notifications || notificationsData.notifications.length === 0) {
      return [
        {
          id: '1',
          title: 'New Blood Request',
          subtitle: 'City Hospital requested O- blood units',
          time: '5 minutes ago',
        },
        {
          id: '2',
          title: 'Donation Campaign Started',
          subtitle: 'University donation campaign is now live',
          time: '1 hour ago',
        },
        {
          id: '3',
          title: 'Low Blood Stock',
          subtitle: 'AB- blood type stock is critically low',
          time: '2 hours ago',
        },
      ];
    }

    return notificationsData.notifications.map(notif => ({
      id: notif.id,
      title: notif.title,
      subtitle: notif.message,
      time: new Date(notif.createdAt).toLocaleTimeString('en-US', { 
        month: 'short', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      href: notif.actionUrl,
    }));
  }, [notificationsData]);

  // Get user profile with real data
  const adminProfile = {
    name: user?.name ?? "Admin",
    initials: user?.name ? user.name.split(' ').map((n: string) => n[0]).join('').toUpperCase() : "AD",
    subtext: "Blood System Manager",
  };

  const adminDropdownItems = [
    { label: "Profile Settings", icon: User, href: "/admin/settings" },
    { label: "Security", icon: Settings, href: "/admin/settings" },
    { 
      label: "Sign Out", 
      variant: "danger" as const, 
      icon: LogOut,
      onClick: handleSignOut
    },
  ];

  return (
    <div className={`flex min-h-screen w-full bg-gray-50 overflow-x-hidden ${collapsed ? "lg:pl-20" : "lg:pl-72"}`}>
      
      {/* Sidebar */}
      <GlobalSidebar 
        open={open} 
        setOpen={setOpen} 
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        menuItems={ADMIN_MENU_ITEMS}
        portalName="Admin"
        showHelpSection={true}
      />

      {/* Main Content */}
      <div className={`flex min-w-0 flex-col flex-1 transition-all duration-300`}>
        
        {/* Topbar */}
        <GlobalTopbar 
          onMenuClick={() => setOpen(true)} 
          collapsed={collapsed} 
          userProfile={adminProfile}
          dropdownItems={adminDropdownItems}
          showNotifications={true}
          notifications={notificationsList}
        />

        {/* Page Content */}
        <main className="mt-16 w-full min-w-0 p-4 sm:p-6">
          <Outlet />
        </main>

      </div>
    </div>
  );
}
