import { Calendar, Droplet, Star } from "lucide-react";

export const stats = [
  {
    id: 1,
    title: "Total Donations",
    value: "5",
    label: "Lifetime donations",
    icon: Droplet,
    color: "red" as const,
    trend: { value: "+1 this year", isUp: true },
  },
  {
    id: 2,
    title: "Average Rating",
    value: "4.9",
    label: "Top 5% of donors",
    icon: Star,
    color: "yellow" as const,
    trend: { value: "Stable", isUp: true },
  },
  {
    id: 3,
    title: "Next Eligibility",
    value: "Mar 15",
    label: "20 days remaining",
    icon: Calendar,
    color: "blue" as const,
  },
];

export const urgentRequests = [
  {
    id: 1,
    hospital: "City General Hospital",
    location: "Downtown, NY",
    bloodGroup: "O+",
    urgency: "High",
    distance: "2.5 km",
  },
  {
    id: 2,
    hospital: "St. Mary's Medical Center",
    location: "Westside, NY",
    bloodGroup: "O+",
    urgency: "Critical",
    distance: "4.1 km",
  },
];
