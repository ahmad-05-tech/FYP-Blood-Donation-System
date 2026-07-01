import { AlertTriangle, Droplet, MapPin } from "lucide-react";

export const stats = [
  {
    title: "Critical Needs",
    value: "1",
    label: "Requires immediate attention",
    icon: AlertTriangle,
    color: "red" as const,
  },
  {
    title: "Nearby Requests",
    value: "3",
    label: "Within 10km radius",
    icon: MapPin,
    color: "blue" as const,
  },
  {
    title: "Matched Units",
    value: "6",
    label: "Total units needed",
    icon: Droplet,
    color: "purple" as const,
  },
];

// Mock Data
export const requests = [
  {
    id: 1,
    patientName: "Sarah Connor",
    hospital: "City General Hospital",
    location: "Downtown, NY",
    bloodGroup: "O+",
    units: 2,
    urgency: "Critical",
    postedTime: "2 hours ago",
    distance: "2.5 km",
    contact: "+1 234 567 890"
  },
  {
    id: 2,
    patientName: "Michael Ross",
    hospital: "St. Mary's Medical Center",
    location: "Westside, NY",
    bloodGroup: "O+",
    units: 1,
    urgency: "High",
    postedTime: "5 hours ago",
    distance: "4.1 km",
    contact: "+1 987 654 321"
  },
  {
    id: 3,
    patientName: "Emily Blunt",
    hospital: "Children's Hospital",
    location: "Uptown, NY",
    bloodGroup: "O+", // Matching user's blood group
    units: 3,
    urgency: "Normal",
    postedTime: "1 day ago",
    distance: "8.0 km",
    contact: "+1 555 000 111"
  }
];
