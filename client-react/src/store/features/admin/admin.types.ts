import type { DonorPublic } from '../donor/donor.types';

export interface AdminNotification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: string;
  actionUrl?: string;
}

export interface AdminNotificationsResponse {
  notifications: AdminNotification[];
  unreadCount: number;
}

export interface AdminDashboardStats {
  totalDonors: number;
  totalRequests: number;
  pendingRequests: number;
  availableUnits: number;
  activeDonors: number;
  inactiveDonors: number;
}

export interface AdminDashboardResponse {
  stats: AdminDashboardStats;
  recentDonors: DonorPublic[];
  chartData: {
    donations: Array<{ date: string; count: number; requests?: number }>;
    requests: Array<{ date: string; count: number }>;
    demand: Array<{ bloodType: string; needed: number }>;
  };
}

export interface AdminDonorsListResponse {
  donors: DonorPublic[];
  total: number;
  page: number;
  limit: number;
}

export interface AdminUserProfile {
  bloodGroup?: string;
  donationType?: string;
  city?: string;
  address?: string;
  phone?: string;
  image?: string;
  availability?: boolean;
  lastDonation?: string;
  age?: number;
  gender?: string;
  weight?: string;
  height?: string;
  bmi?: number;
  medicalConditions?: string;
  allergies?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface AdminUserRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'admin' | 'user' | 'donor';
  status: 'Active' | 'Inactive';
  registeredDate: string;
  lastActive: string;
  bloodGroup?: string;
  city?: string;
  image?: string;
  donorProfile?: AdminUserProfile | null;
}

export interface AdminUsersListResponse {
  users: AdminUserRecord[];
  total: number;
  page: number;
  limit: number;
}

export interface AdminRequestsListResponse {
  requests: Array<{
    id: string;
    requesterUserId?: string;
    requesterName?: string;
    requesterEmail?: string;
    hospital: string;
    bloodType: string;
    quantity: number;
    urgency: string;
    status: string;
    createdAt: string;
    patient?: string;
    phone?: string;
    reason?: string;
    source?: string;
  }>;
  total: number;
  page: number;
  limit: number;
}

export interface AdminRecipientsListResponse {
  recipients: Array<{
    id: string;
    name: string;
    email?: string;
    age?: number;
    gender?: string;
    bloodType: string;
    hospital: string;
    city?: string;
    phone?: string;
    status: string;
    requestDate: string;
  }>;
  total: number;
  page: number;
  limit: number;
}

export interface AdminComplaintsListResponse {
  complaints: Array<{
    id: number;
    from: string;
    subject: string;
    category: string;
    priority: string;
    status: string;
    createdDate: string;
  }>;
  total: number;
  page: number;
  limit: number;
}

export interface AdminCampaignsListResponse {
  campaigns: Array<{
    id: string;
    name: string;
    description: string;
    location: string;
    startDate: string;
    endDate: string;
    status: string;
    participantsCount: number;
    targetCount: number;
  }>;
  total: number;
  page: number;
  limit: number;
}

export interface AdminInventoryResponse {
  inventory: Array<{
    bloodType: string;
    available: number;
    reserved: number;
    expired: number;
    lastUpdated: string;
  }>;
}

export interface AdminReportsResponse {
  reports: Array<{
    id: string;
    title: string;
    generatedDate: string;
    type: string;
    status: string;
  }>;
  total: number;
  page: number;
  limit: number;
}

export interface AdminReviewsListResponse {
  reviews: Array<{
    id: string;
    name: string;
    email?: string;
    rating: number;
    text: string;
    location?: string;
    type?: string;
    status: 'Pending' | 'Approved' | 'Rejected';
    createdAt: string;
  }>;
  total: number;
  page: number;
  limit: number;
}

export interface AdminExpertsListResponse {
  experts: Array<{
    id: string;
    name: string;
    title: string;
    description: string;
    image: string;
    linkedin?: string;
    twitter?: string;
    email?: string;
    status: 'Active' | 'Inactive';
  }>;
  total: number;
  page: number;
  limit: number;
}

export interface AdminCampaignDonationRequestsResponse {
  requests: Array<{
    id: string;
    from: string;
    subject: string;
    status: 'Pending' | 'Accepted' | 'Rejected';
    description: string;
    email?: string;
    phone?: string;
    createdAt: string;
  }>;
  total: number;
  page: number;
  limit: number;
}
