import {
  LayoutDashboard,
  User,
  History,
  Calendar,
  HeartPulse,
  MessageSquare,
  Settings,
  Users,
  AlertCircle,
  FileText,
  Droplet,
  Star,
  Stethoscope,
  HeartHandshake,
} from "lucide-react";

export const DONOR_MENU_ITEMS = [
  { name: "Dashboard", href: "/donor-dashboard", icon: LayoutDashboard },
  { name: "My Profile", href: "/donor-dashboard/profile", icon: User },
  { name: "Donation History", href: "/donor-dashboard/history", icon: History },
  { name: "Appointments", href: "/donor-dashboard/appointments", icon: Calendar },
  { name: "Blood Requests", href: "/donor-dashboard/requests", icon: HeartPulse },
  { name: "Messages", href: "/donor-dashboard/messages", icon: MessageSquare },
  { name: "Settings", href: "/donor-dashboard/settings", icon: Settings },
];

export const ADMIN_MENU_ITEMS = [
  { name: "Overview", href: "/admin/overview", icon: LayoutDashboard },
  { name: "Users", href: "/admin/users", icon: Users },
  { name: "Inventory", href: "/admin/inventory", icon: Droplet },
  { name: "Donors", href: "/admin/donors", icon: Users },
  { name: "Blood Requests", href: "/admin/requests", icon: HeartPulse },
  {
    name: "Campaign Requests",
    href: "/admin/campaign-donation-requests",
    icon: HeartHandshake,
  },
  { name: "Recipients", href: "/admin/recipients", icon: Users },
  { name: "Campaigns", href: "/admin/campaigns", icon: Calendar },
  { name: "Complaints", href: "/admin/complaints", icon: AlertCircle },
  { name: "Reviews", href: "/admin/reviews", icon: Star },
  { name: "Experts", href: "/admin/experts", icon: Stethoscope },
  { name: "Reports", href: "/admin/reports", icon: FileText },
  { name: "Settings", href: "/admin/settings", icon: Settings },
];
