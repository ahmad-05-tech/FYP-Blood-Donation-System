"use client";

import React from "react";
import { TrendingUp } from "lucide-react";

interface StatItem {
  label: string;
  value: string | number;
  badge?: {
    text: string;
    type: "warning" | "error" | "success" | "info";
    animate?: boolean;
  };
  subtext?: string;
}

interface ProgressItem {
  label: string;
  value: number;
  color?: string;
}

interface GlobalSummaryStatsProps {
  stats: StatItem[];
  progress?: ProgressItem;
  className?: string;
}

export default function GlobalSummaryStats({ stats, progress, className = "" }: GlobalSummaryStatsProps) {
  const getBadgeStyles = (type: string) => {
    switch (type) {
      case "warning": return "bg-yellow-100 text-yellow-700 border border-yellow-300";
      case "error": return "bg-red-100 text-red-700 border border-red-300";
      case "success": return "bg-emerald-100 text-emerald-700 border border-emerald-300";
      default: return "bg-blue-100 text-blue-700 border border-blue-300";
    }
  };

  const getTextColor = (type: string) => {
    switch (type) {
      case "warning": return "text-yellow-700";
      case "error": return "text-red-700";
      case "success": return "text-emerald-700";
      default: return "text-[#1D3557]";
    }
  };

  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:flex lg:items-center gap-5 py-6 px-6 bg-gradient-to-br from-white via-white to-slate-50 rounded-2xl border border-gray-150 shadow-sm hover:shadow-md transition-shadow ${className}`}>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:items-center gap-6 flex-1">
        {stats.map((stat, index) => (
          <div 
            key={index} 
            className="flex flex-col gap-2 lg:pr-6 lg:border-r border-gray-200 last:border-0"
          >
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest">
              {stat.label}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <span className={`text-2xl lg:text-3xl font-black ${stat.badge ? getTextColor(stat.badge.type) : "text-[#1D3557]"}`}>
                {typeof stat.value === 'number' ? stat.value.toLocaleString() : stat.value}
              </span>
              {stat.badge && (
                <span className={`text-xs px-2.5 py-1 rounded-lg font-bold ${getBadgeStyles(stat.badge.type)} ${stat.badge.animate ? "animate-pulse" : ""}`}>
                  {stat.badge.text}
                </span>
              )}
            </div>
            {stat.subtext && (
              <span className="text-xs text-gray-500 font-normal">{stat.subtext}</span>
            )}
          </div>
        ))}
      </div>
      
      {progress && (
        <div className="flex flex-col gap-2.5 w-full lg:w-auto lg:min-w-[220px] lg:ml-auto pt-6 lg:pt-0 border-t lg:border-t-0 lg:pl-6 lg:border-l border-gray-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest">
              {progress.label}
            </span>
            <span className="text-sm font-bold text-[#1D3557] flex items-center gap-1">
              <TrendingUp size={14} className="text-emerald-600" />
              {progress.value}%
            </span>
          </div>
          <div className="h-2.5 bg-gray-200 rounded-full overflow-hidden shadow-inner">
            <div 
              className="h-full rounded-full transition-all duration-700 ease-out shadow-md" 
              style={{ 
                width: `${progress.value}%`,
                backgroundColor: progress.color || "#1D3557"
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
