export type DonorBloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
export type DonationType = 'Blood' | 'Plasma' | 'Organ';
export type DonorGender = 'Male' | 'Female' | 'Other';
export type DonorStatus = 'Free' | 'Paid';

/** Shape returned by GET /donors (public listing) */
export interface DonorPublic {
  _id: string;
  userId?: string;
  name: string;
  donationType: DonationType;
  bloodGroup: DonorBloodGroup;
  rating: number;
  status: DonorStatus;
  address: string;
  city: string;
  phone: string;
  email: string;
  image?: string;
  serviceFee?: number; // Service fee for paid donations (USD)
  registrationDate?: string;
  lastDonation?: string;
  totalDonations?: number;
  age?: number;
  gender?: DonorGender;
  weight?: string;
  height?: string;
  bmi?: number;
  medicalConditions?: string;
  allergies?: string;
  availability?: boolean;
}

/** Full donor document returned by GET /donors/me */
export interface DonorProfile extends DonorPublic {
  userId: string;
  age: number;
  weight: string;
  height?: string; // in cm
  bmi?: number;
  gender: DonorGender;
  medicalConditions: string;
  bloodPressure?: string; // Format: 120/80
  hemoglobinLevel?: number; // in g/dL
  lastHealthCheckup?: string; // Date: YYYY-MM-DD
  hasTattooOrPiercing?: boolean;
  tattooOrPiercingDetails?: string;
  currentMedications?: string;
  allergies?: string;
  dietaryRestrictions?: string;
  lastDonation?: string;
  availability: boolean;
  serviceFee?: number; // Donation fee in currency units (only when status is 'Paid')
}

export interface DonorUploadSignatureResponse {
  cloudName: string;
  apiKey: string;
  folder: string;
  timestamp: number;
  signature: string;
}

export interface CreateDonorRequest {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  bloodGroup: DonorBloodGroup;
  donationType: DonationType;
  age: number;
  weight: string;
  height?: string; // in cm
  bmi?: number;
  gender: DonorGender;
  medicalConditions?: string;
  bloodPressure?: string; // Format: 120/80
  hemoglobinLevel?: number; // in g/dL
  lastHealthCheckup?: string; // Date: YYYY-MM-DD
  hasTattooOrPiercing?: boolean;
  tattooOrPiercingDetails?: string;
  currentMedications?: string;
  allergies?: string;
  dietaryRestrictions?: string;
  lastDonation?: string;
  availability?: boolean;
  status?: DonorStatus;
  serviceFee?: number; // Donation fee in currency units ($0-$100)
  image?: string;
}

export type UpdateDonorRequest = Partial<CreateDonorRequest>;

export interface DashboardStat {
  label: string;
  value: string | number;
  badge?: {
    text: string;
    type: 'warning' | 'error' | 'success' | 'info';
  };
  subtext?: string;
}

export interface DashboardProgress {
  label: string;
  value: number;
}

export interface DashboardActivityItem {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  status: 'Completed' | 'Upcoming';
}

export interface DashboardRequestItem {
  id: number;
  hospital: string;
  location: string;
  bloodGroup: string;
  urgency: string;
  distance: string;
}

export interface EligibilityChartPoint {
  label: string;
  readiness: number;
  target: number;
  checkpointDate?: string;
}

export interface ReadinessChartPoint {
  name: string;
  value: number;
  color: string;
}

export interface DonorDashboardResponse {
  donorProfile: DonorProfile | null;
  welcomeName: string;
  stats: DashboardStat[];
  progress: DashboardProgress;
  recentActivity: DashboardActivityItem[];
  matchedRequests: DashboardRequestItem[];
  eligibilityChart: EligibilityChartPoint[];
  readinessChart: ReadinessChartPoint[];
}

export interface DonorAppointment {
  _id: string;
  hospital: string;
  date: string;
  time: string;
  location: string;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
  type: 'Whole Blood' | 'Platelets' | 'Plasma' | 'Organ';
}

export interface AppointmentStat {
  title: string;
  value: string;
  label: string;
  color: 'blue' | 'green' | 'purple';
}

export interface DonorAppointmentsResponse {
  stats: AppointmentStat[];
  upcomingAppointments: DonorAppointment[];
  pastAppointments: DonorAppointment[];
  locations: string[];
  times: string[];
}

export interface CreateAppointmentRequest {
  hospital: string;
  date: string;
  time: string;
  location: string;
  type: 'Whole Blood' | 'Platelets' | 'Plasma' | 'Organ';
}

export interface HistoryStat {
  title: string;
  value: string;
  label: string;
  color: 'red' | 'blue' | 'yellow';
}

export interface DonationHistoryItem {
  id: number;
  sourceType: 'appointment' | 'request';
  sourceId: string;
  title: string;
  date: string;
  location: string;
  type: string;
  amount: string;
  status: string;
  certificateId: string;
  requesterName?: string;
  requesterEmail?: string;
  patientName?: string;
  bloodGroup?: string;
  units?: number;
  urgency?: string;
  contact?: string;
  details?: Record<string, string | number | undefined>;
}

export interface DonorHistoryResponse {
  stats: HistoryStat[];
  history: DonationHistoryItem[];
}

export interface HideHistoryEntryInput {
  sourceType: 'appointment' | 'request';
  sourceId: string;
}

export interface BloodRequestItem {
  requestId: string;
  id: number;
  requesterUserId?: string;
  requesterName?: string;
  requesterEmail?: string;
  patientName: string;
  hospital: string;
  location: string;
  bloodGroup: string;
  units: number;
  urgency: string;
  postedTime: string;
  distance: string;
  contact: string;
  status: 'Pending' | 'Accepted' | 'Fulfilled' | 'Closed';
}

export interface CreateBloodRequestInput {
  patientName?: string;
  hospital: string;
  location: string;
  city: string;
  bloodGroup: string;
  units: number;
  urgency?: 'Critical' | 'High' | 'Moderate';
  contact: string;
  distanceKm?: number;
}

export interface UpdateBloodRequestStatusInput {
  requestId: string;
  status: 'Pending' | 'Accepted' | 'Fulfilled' | 'Closed';
}

export interface DonorRequestsResponse {
  stats: DashboardStat[];
  requests: BloodRequestItem[];
  myRequests: BloodRequestItem[];
}

export interface NotificationSettings {
  email: boolean;
  sms: boolean;
  urgentAlerts: boolean;
  promotions: boolean;
}

export interface DonorSettingsResponse {
  notifications: NotificationSettings;
  profile: {
    name: string;
    email: string;
  };
}

export type UpdateNotificationSettingsRequest = Partial<NotificationSettings>;
