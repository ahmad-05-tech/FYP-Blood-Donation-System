import { Complaint } from "./types";

export const initialComplaints: Complaint[] = [
  { id: 1, subject: "Delayed blood delivery", from: "Jinnah Hospital", category: "Delivery", status: "Pending", priority: "High", date: "2026-02-25", description: "Blood units were delivered 2 hours late causing inconvenience.", email: "contact@jinnah.org", phone: "+92 300 1111111" },
  { id: 2, subject: "Poor staff behavior", from: "City Hospital", category: "Service", status: "Resolved", priority: "Medium", date: "2026-02-24", description: "Staff member was rude during donation process.", email: "admin@cityhospital.org", phone: "+92 300 2222222", resolution: "Staff member has been warned and training provided." },
  { id: 3, subject: "Wrong blood type provided", from: "Civil Hospital", category: "Error", status: "Pending", priority: "High", date: "2026-02-23", description: "Received A+ instead of requested O- blood type.", email: "info@civilhospital.org", phone: "+92 300 3333333" },
  { id: 4, subject: "Campaign information inaccurate", from: "Ahmed Khan", category: "Information", status: "Resolved", priority: "Low", date: "2026-02-20", description: "Campaign timing was different from what was advertised.", email: "ahmed.khan@email.com", phone: "+92 300 4444444", resolution: "Updated all campaign posters and website info." },
  { id: 5, subject: "Insufficient blood stock", from: "Mayo Hospital", category: "Stock", status: "Pending", priority: "High", date: "2026-02-22", description: "Requested 10 units but only 3 were available.", email: "mayo@hospital.org", phone: "+92 300 5555555" },
  { id: 6, subject: "Donor card not received", from: "Sara Malik", category: "Administrative", status: "Resolved", priority: "Low", date: "2026-02-18", description: "Haven't received donor card after 2 weeks.", email: "sara.malik@email.com", phone: "+92 300 6666666", resolution: "New card dispatched via express courier." },
];

export const statuses = ["Pending", "Resolved", "Rejected"];
export const priorities = ["High", "Medium", "Low"];
export const categories = ["All", "Delivery", "Service", "Error", "Information", "Stock", "Administrative"];
