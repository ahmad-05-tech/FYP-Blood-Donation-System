import { CheckCircle, Clock, List } from "lucide-react";

export const stats = [
  {
    title: "Upcoming",
    value: "3",
    label: "Scheduled visits",
    icon: Clock,
    color: "blue" as const,
  },
  {
    title: "Completed",
    value: "12",
    label: "Lifetime visits",
    icon: CheckCircle,
    color: "green" as const,
  },
  {
    title: "Total Booked",
    value: "15",
    label: "All appointments",
    icon: List,
    color: "purple" as const,
  },
];

// Mock Data
export const upcomingAppointments = [
  {
    id: 1,
    hospital: "City General Hospital",
    date: "2026-03-20",
    time: "10:00 AM",
    location: "123 Healthcare Ave, Downtown",
    status: "Confirmed",
    type: "Whole Blood"
  },
  {
    id: 4,
    hospital: "Downtown Blood Center",
    date: "2026-03-25",
    time: "01:30 PM",
    location: "200 Wellness St, Midtown",
    status: "Confirmed",
    type: "Platelets"
  },
  {
    id: 5,
    hospital: "Community Health Clinic",
    date: "2026-04-02",
    time: "09:30 AM",
    location: "12 Harmony Ave, Eastside",
    status: "Pending",
    type: "Plasma"
  }
];

export const pastAppointments = [
  {
    id: 2,
    hospital: "Red Cross Center",
    date: "2025-12-12",
    time: "02:30 PM",
    location: "45 Community Rd, Westside",
    status: "Completed",
    type: "Whole Blood"
  },
  {
    id: 3,
    hospital: "St. Mary's Clinic",
    date: "2025-08-15",
    time: "09:00 AM",
    location: "89 Medical Blvd, North",
    status: "Cancelled",
    type: "Plasma"
  },
  {
    id: 6,
    hospital: "Downtown Blood Center",
    date: "2025-05-20",
    time: "11:00 AM",
    location: "200 Wellness St, Midtown",
    status: "Completed",
    type: "Whole Blood"
  },
  {
    id: 7,
    hospital: "City General Hospital",
    date: "2025-02-10",
    time: "03:45 PM",
    location: "123 Healthcare Ave, Downtown",
    status: "Completed",
    type: "Platelets"
  },
  {
    id: 8,
    hospital: "Community Health Clinic",
    date: "2024-11-05",
    time: "10:15 AM",
    location: "12 Harmony Ave, Eastside",
    status: "Completed",
    type: "Whole Blood"
  }
];

export const locations = [
  "City General Hospital",
  "Red Cross Mobile Camp",
  "St. Mary's Medical Center",
  "Downtown Blood Bank"
];

export const times = [
  "09:00 AM", "10:00 AM", "11:00 AM", 
  "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"
];
