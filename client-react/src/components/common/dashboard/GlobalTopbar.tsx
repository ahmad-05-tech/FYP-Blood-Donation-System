"use client";

import { useState, useRef, useEffect, ReactNode } from "react";
import {
  Menu,
  Bell,
  Search,
  ChevronDown,
  LucideIcon,
} from "lucide-react";
import Link from "next/link";

export interface DropdownItem {
  label: string;
  href?: string;
  onClick?: () => void;
  icon: LucideIcon;
  variant?: "default" | "danger";
}

interface UserProfile {
  name: string;
  initials: string;
  subtext?: ReactNode;
  email?: string;
  avatarUrl?: string;
}

interface NotificationItem {
  id: string;
  title: string;
  subtitle: string;
  time: string;
  href?: string;
}

interface GlobalTopbarProps {
  onMenuClick: () => void;
  collapsed?: boolean;
  searchPlaceholder?: string;
  userProfile: UserProfile;
  dropdownItems: DropdownItem[];
  showNotifications?: boolean;
  notifications?: NotificationItem[];
}

export default function GlobalTopbar({
  onMenuClick,
  collapsed = false,
  searchPlaceholder,
  userProfile,
  dropdownItems,
  showNotifications = true,
  notifications = [],
}: GlobalTopbarProps) {
  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);
  const [notificationsOpen, setNotificationsOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const notificationRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }

      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target as Node)
      ) {
        setNotificationsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 h-16 bg-white border-b border-gray-200 px-4 sm:px-8 flex items-center justify-between z-40 transition-all duration-300 ${
        collapsed ? "lg:left-20" : "lg:left-72"
      } left-0`}
    >
      {/* Left Section */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
          aria-label="Open Menu"
        >
          <Menu size={24} className="text-[#1D3557]" />
        </button>

        {/* Search */}
        {searchPlaceholder && (
          <div className="hidden md:flex items-center bg-gray-100 border border-gray-200 rounded-full px-4 py-1.5 focus-within:ring-2 focus-within:ring-[#9F0712]/40 transition-all">
            <Search size={18} className="text-[#1D3557]/60" />
            <input
              type="text"
              placeholder={searchPlaceholder}
              className="bg-transparent border-none focus:ring-0 text-sm text-[#1D3557] placeholder:text-gray-400 ml-2 w-48 lg:w-64 outline-none"
            />
          </div>
        )}
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3 sm:gap-5">
        {/* Notifications */}
        {showNotifications && (
          <div className="relative" ref={notificationRef}>
            <button
              className="relative p-2 hover:bg-gray-100 rounded-full transition-all cursor-pointer"
              onClick={() => setNotificationsOpen((prev) => !prev)}
              aria-label="Toggle notifications"
            >
              <Bell size={22} className="text-[#1D3557]" />
              {notifications.length > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-4 h-4 px-1 bg-[#9F0712] text-white rounded-full text-[10px] font-bold grid place-items-center">
                  {Math.min(9, notifications.length)}
                </span>
              )}
            </button>

            {notificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-gray-100 py-2 animate-in fade-in slide-in-from-top-2">
                <div className="px-4 pb-2 border-b border-gray-100">
                  <p className="text-sm font-semibold text-[#1D3557]">Notifications</p>
                  <p className="text-xs text-gray-500">Latest request matches near you</p>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.length > 0 ? (
                    notifications.map((item) => {
                      const content = (
                        <>
                          <p className="text-sm font-semibold text-[#1D3557] truncate">{item.title}</p>
                          <p className="text-xs text-gray-500 truncate">{item.subtitle}</p>
                          <p className="text-[10px] text-gray-400 mt-1">{item.time}</p>
                        </>
                      );

                      if (item.href) {
                        return (
                          <Link
                            key={item.id}
                            href={item.href}
                            className="block px-4 py-3 hover:bg-gray-50"
                            onClick={() => setNotificationsOpen(false)}
                          >
                            {content}
                          </Link>
                        );
                      }

                      return (
                        <div key={item.id} className="px-4 py-3 hover:bg-gray-50">
                          {content}
                        </div>
                      );
                    })
                  ) : (
                    <div className="px-4 py-8 text-center text-sm text-gray-500">No new notifications</div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        <div className="h-8 w-px bg-gray-200 hidden sm:block" />

        {/* Profile Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-3 p-1 pr-2 hover:bg-gray-100 rounded-full transition-all cursor-pointer"
          >
            {userProfile.avatarUrl ? (
              <img
                src={userProfile.avatarUrl}
                alt={userProfile.name}
                className="w-9 h-9 rounded-full object-cover border border-gray-200"
              />
            ) : (
              <div className="w-9 h-9 rounded-full bg-[#1D3557] text-white flex items-center justify-center font-bold">
                {userProfile.initials}
              </div>
            )}

            <div className="hidden sm:block text-left">
              <p className="text-sm font-medium text-[#1D3557] leading-none">
                {userProfile.name}
              </p>
              {userProfile.subtext && (
                <div className="text-[10px] text-gray-400 mt-1 font-semibold">
                  {userProfile.subtext}
                </div>
              )}
            </div>

            <ChevronDown
              size={16}
              className={`text-gray-400 transition-transform duration-200 ${
                dropdownOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Dropdown Menu */}
          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-100 py-1 animate-in fade-in slide-in-from-top-2">
              <div className="px-4 py-3 border-b border-gray-100 sm:hidden">
                <p className="text-sm font-medium text-[#1D3557]">{userProfile.name}</p>
                {userProfile.email && (
                  <p className="text-xs text-gray-500">{userProfile.email}</p>
                )}
              </div>
              
              {dropdownItems.map((item, index) => {
                const Icon = item.icon;
                const isDanger = item.variant === "danger";
                
                const content = (
                  <>
                    <Icon size={18} className={isDanger ? "text-[#9F0712]" : "text-[#1D3557]"} />
                    {item.label}
                  </>
                );

                const className = `w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                  isDanger 
                    ? "text-[#9F0712] hover:bg-red-50 font-medium" 
                    : "text-[#1D3557] hover:bg-gray-50"
                }`;

                if (item.href) {
                  return (
                    <Link
                      key={index}
                      href={item.href}
                      className={className}
                      onClick={() => setDropdownOpen(false)}
                    >
                      {content}
                    </Link>
                  );
                }

                return (
                  <button
                    key={index}
                    className={className}
                    onClick={() => {
                      item.onClick?.();
                      setDropdownOpen(false);
                    }}
                  >
                    {content}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
