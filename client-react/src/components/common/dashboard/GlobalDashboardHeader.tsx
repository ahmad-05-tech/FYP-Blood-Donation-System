"use client";

import React from "react";

interface GlobalDashboardHeaderProps {
  title: string | React.ReactNode;
  description: string;
  action?: React.ReactNode;
}

export default function GlobalDashboardHeader({ title, description, action }: GlobalDashboardHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 md:py-6">
      <div className="max-w-2xl">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#1D3557] leading-tight">
          {title}
        </h1>
        <p className="text-gray-500 mt-1.5 text-xs sm:text-sm md:text-base leading-relaxed">
          {description}
        </p>
      </div>
      {action && (
        <div className="shrink-0 w-full sm:w-auto mt-2 sm:mt-0">
          {action}
        </div>
      )}
    </div>
  );
}
