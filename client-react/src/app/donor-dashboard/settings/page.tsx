"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import NotificationSettings from "@/features/donor-dashboard/donor-settings/NotificationSettings";
import SecuritySettings from "@/features/donor-dashboard/donor-settings/SecuritySettings";
import DangerZone from "@/features/donor-dashboard/donor-settings/DangerZone";
import GlobalDashboardHeader from "@/components/common/dashboard/GlobalDashboardHeader";
import { toast } from "sonner";
import { clearCredentials } from "@/store/features/auth/authSlice";
import { useChangePasswordMutation, useDeleteAccountMutation } from "@/store/features/auth/authApi";
import { useAppDispatch } from "@/store/hooks";
import { useGetDonorSettingsQuery, useUpdateDonorSettingsMutation } from "@/store/features/donor/donorApi";

export default function SettingsPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { data, isLoading } = useGetDonorSettingsQuery();
  const [updateSettings, { isLoading: isSavingSettings }] = useUpdateDonorSettingsMutation();
  const [changePassword, { isLoading: isChangingPassword }] = useChangePasswordMutation();
  const [deleteAccount, { isLoading: isDeleting }] = useDeleteAccountMutation();
  const [notificationsOverride, setNotificationsOverride] = useState<null | {
    email: boolean;
    sms: boolean;
    urgentAlerts: boolean;
    promotions: boolean;
  }>(null);

  const notifications = useMemo(
    () =>
      notificationsOverride ??
      data?.notifications ?? {
        email: true,
        sms: false,
        urgentAlerts: true,
        promotions: false,
      },
    [data?.notifications, notificationsOverride],
  );

  const toggleNotification = async (key: keyof typeof notifications) => {
    const next = { ...notifications, [key]: !notifications[key] };
    setNotificationsOverride(next);
    try {
      await updateSettings({ [key]: next[key] }).unwrap();
      toast.success('Notification settings updated');
    } catch {
      setNotificationsOverride(notifications);
      toast.error('Failed to update notification settings');
    }
  };

  const handlePasswordChange = async (values: { currentPassword: string; newPassword: string }) => {
    try {
      await changePassword(values).unwrap();
      toast.success('Password updated successfully');
    } catch {
      toast.error('Failed to update password');
    }
  };

  const handleDeleteAccount = async () => {
    try {
      await deleteAccount().unwrap();
      dispatch(clearCredentials());
      toast.success('Account deleted successfully');
      router.replace('/');
    } catch {
      toast.error('Failed to delete account');
    }
  };

  if (isLoading) {
    return <div className="min-h-[30vh] grid place-items-center text-gray-500 animate-pulse">Loading settings...</div>;
  }

  return (
    <div className="max-w-4xl space-y-8 pb-10">
      <GlobalDashboardHeader 
        title="Settings"
        description="Manage your account settings and preferences."
      />

      <NotificationSettings notifications={notifications} onToggle={toggleNotification} isSaving={isSavingSettings} />
      
      <SecuritySettings onSubmit={handlePasswordChange} isSaving={isChangingPassword} />

      <DangerZone onDelete={handleDeleteAccount} isDeleting={isDeleting} />
    </div>
  );
}
