import { Award, Calendar, Droplet } from "lucide-react";

export const stats = [
  {
    title: "Total Units",
    value: "2,250",
    label: "ml donated so far",
    icon: Droplet,
    color: "red" as const,
  },
  {
    title: "Last Donation",
    value: "Dec 12",
    label: "74 days ago",
    icon: Calendar,
    color: "blue" as const,
  },
  {
    title: "Milestones",
    value: "3",
    label: "Awards achieved",
    icon: Award,
    color: "yellow" as const,
  },
];

export const history = [
  {
    id: 1,
    date: "Dec 12, 2025",
    location: "City General Hospital",
    type: "Whole Blood",
    amount: "450ml",
    status: "Completed",
    certificateId: "CERT-2025-001"
  },
  {
    id: 2,
    date: "Aug 15, 2025",
    location: "Red Cross Mobile Camp",
    type: "Whole Blood",
    amount: "450ml",
    status: "Completed",
    certificateId: "CERT-2025-002"
  },
  {
    id: 3,
    date: "Jan 10, 2025",
    location: "St. Mary's Medical Center",
    type: "Platelets",
    amount: "250ml",
    status: "Completed",
    certificateId: "CERT-2025-003"
  }
];
