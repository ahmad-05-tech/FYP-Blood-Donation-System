import { Clock, CheckCircle, XCircle } from "lucide-react";

export const getStatusIcon = (status: string) => {
  switch (status) {
    case "Pending": return <Clock size={16} className="text-yellow-500" />;
    case "Resolved": return <CheckCircle size={16} className="text-green-500" />;
    case "Rejected": return <XCircle size={16} className="text-red-500" />;
    default: return null;
  }
};

export const getStatusColor = (status: string) => {
  switch (status) {
    case "Pending": return "bg-yellow-100 text-yellow-700";
    case "Resolved": return "bg-green-100 text-green-700";
    case "Rejected": return "bg-red-100 text-red-700";
    default: return "bg-gray-100 text-gray-700";
  }
};

export const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "High": return "text-red-600 bg-red-100";
    case "Medium": return "text-orange-600 bg-orange-100";
    case "Low": return "text-gray-600 bg-gray-100";
    default: return "text-gray-600 bg-gray-100";
  }
};
