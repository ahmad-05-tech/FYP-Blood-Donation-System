export interface Complaint {
  id: string | number;
  subject: string;
  from: string;
  category: string;
  status: "Pending" | "Resolved" | "Rejected";
  priority: "High" | "Medium" | "Low";
  date: string;
  description: string;
  email?: string;
  phone?: string;
  resolution?: string;
}
