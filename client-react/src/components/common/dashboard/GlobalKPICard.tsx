"use client";

import { motion } from "framer-motion";
import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";

export interface GlobalKPICardProps {
  title: string;
  value: string | number;
  label?: string;
  icon: LucideIcon;
  trend?: {
    value: string;
    isUp: boolean;
  };
  color?: "red" | "blue" | "green" | "yellow" | "purple";
  index?: number;
}

const colorMap = {
  red: {
    text: "text-red-500",
    border: "border-red-100",
  },
  blue: {
    text: "text-blue-500",
    border: "border-blue-100",
  },
  green: {
    text: "text-green-500",
    border: "border-green-100",
  },
  yellow: {
    text: "text-yellow-500",
    border: "border-yellow-100",
  },
  purple: {
    text: "text-purple-500",
    border: "border-purple-100",
  },
};

export default function GlobalKPICard({
  title,
  value,
  label,
  icon: Icon,
  trend,
  color = "blue",
  index = 0,
}: GlobalKPICardProps) {
  const colors = colorMap[color];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className={`bg-white p-4 rounded-xl border border-gray-100 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.07)] hover:border-gray-200 hover:shadow-[0_4px_15px_-3px_rgba(0,0,0,0.08)] transition-all duration-300 group`}
    >
      <div className="flex items-center justify-between mb-3">
        <div className={`p-2 rounded-lg bg-gray-50 group-hover:bg-white transition-colors duration-300 ${colors.text}`}>
          <Icon size={18} strokeWidth={2.5} />
        </div>
        {trend && (
          <div
            className={`flex items-center gap-1 text-[11px] font-semibold ${
              trend.isUp ? "text-green-500" : "text-red-500"
            }`}
          >
            {trend.isUp ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            <span>{trend.value}</span>
          </div>
        )}
      </div>

      <div className="space-y-1">
        <p className="text-[11px] font-medium text-gray-500 uppercase tracking-tight">
          {title}
        </p>
        <div className="flex items-baseline gap-2">
          <h3 className="text-xl font-bold text-[#1D3557]">
            {value}
          </h3>
          {label && (
            <span className="text-[10px] text-gray-400 font-normal">
              {label}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
