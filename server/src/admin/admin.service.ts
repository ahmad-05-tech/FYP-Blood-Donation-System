import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Donor } from '../donor/schemas/donor.schema';
import { DonorAppointment } from '../donor/schemas/donor-appointment.schema';
import { BloodRequest } from '../donor/schemas/blood-request.schema';
import { User } from '../user/schemas/user.schema';
import { AdminRequest } from './schemas/admin-request.schema';
import { AdminComplaint } from './schemas/admin-complaint.schema';
import { AdminRecipient } from './schemas/admin-recipient.schema';
import { AdminInventory } from './schemas/admin-inventory.schema';
import { AdminCampaign } from './schemas/admin-campaign.schema';
import { AdminReview } from './schemas/admin-review.schema';
import { AdminExpert } from './schemas/admin-expert.schema';

type AdminUserRole = 'admin' | 'user' | 'donor';

type AdminUserProfile = {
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
};

type AdminUserRecord = {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: AdminUserRole;
  status: 'Active' | 'Inactive';
  registeredDate: string;
  lastActive: string;
  bloodGroup?: string;
  city?: string;
  image?: string;
  donorProfile?: AdminUserProfile | null;
};

type RequestStatus = 'Pending' | 'Approved' | 'Rejected';
type ComplaintStatus = 'Pending' | 'Resolved' | 'Rejected';
type RecipientStatus = 'Active' | 'Inactive';
const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

@Injectable()
export class AdminService implements OnModuleInit {
  private requestsCache: Array<{
    id: string;
    requesterUserId?: string;
    requesterName?: string;
    requesterEmail?: string;
    patient: string;
    hospital: string;
    phone: string;
    reason: string;
    bloodType: string;
    quantity: number;
    urgency: string;
    status: RequestStatus;
    createdAt: string;
  }> = [];

  private complaintsCache: Array<{
    id: string;
    from: string;
    subject: string;
    category: string;
    priority: string;
    status: ComplaintStatus;
    description: string;
    createdDate: string;
    resolution?: string;
    email?: string;
    phone?: string;
  }> = [];

  private recipientsCache: Array<{
    id: string;
    name: string;
    age?: number;
    gender?: string;
    bloodType: string;
    hospital: string;
    city?: string;
    phone?: string;
    status: RecipientStatus;
    requestDate: string;
  }> = [];

  private inventoryCache: Array<{
    bloodType: string;
    available: number;
    reserved: number;
    expired: number;
    lastUpdated: string;
  }> = [];

  private campaignsCache: Array<{
    id: string;
    name: string;
    description: string;
    location: string;
    startDate: string;
    endDate: string;
    status: string;
    participantsCount: number;
    targetCount: number;
  }> = [];

  constructor(
    @InjectModel(Donor.name) private donorModel: Model<Donor>,
    @InjectModel(DonorAppointment.name)
    private appointmentModel: Model<DonorAppointment>,
    @InjectModel(BloodRequest.name)
    private bloodRequestModel: Model<BloodRequest>,
    @InjectModel(User.name) private userModel: Model<User>,
    @InjectModel(AdminRequest.name) private requestModel: Model<AdminRequest>,
    @InjectModel(AdminComplaint.name)
    private complaintModel: Model<AdminComplaint>,
    @InjectModel(AdminRecipient.name)
    private recipientModel: Model<AdminRecipient>,
    @InjectModel(AdminInventory.name)
    private inventoryModel: Model<AdminInventory>,
    @InjectModel(AdminCampaign.name)
    private campaignModel: Model<AdminCampaign>,
    @InjectModel(AdminReview.name)
    private reviewModel: Model<AdminReview>,
    @InjectModel(AdminExpert.name)
    private expertModel: Model<AdminExpert>,
  ) {}

  async onModuleInit() {
    await this.refreshCaches();
  }

  private mapCampaign(campaign: any) {
    return {
      id: String(campaign._id),
      name: campaign.name,
      description: campaign.description ?? '',
      location: campaign.location ?? '',
      startDate: campaign.startDate ?? '',
      endDate: campaign.endDate ?? '',
      status: campaign.status,
      participantsCount: Number(campaign.participantsCount ?? 0),
      targetCount: Number(campaign.targetCount ?? 0),
    };
  }

  private async refreshCaches() {
    await this.ensureDefaultInventoryRows();

    const [requests, complaints, bloodRequests, inventory, campaigns] =
      await Promise.all([
        this.requestModel.find().sort({ createdAt: -1 }).lean(),
        this.complaintModel.find().sort({ createdAt: -1 }).lean(),
        this.bloodRequestModel.find().sort({ createdAt: -1 }).lean(),
        this.inventoryModel.find().sort({ bloodType: 1 }).lean(),
        this.campaignModel.find().sort({ createdAt: -1 }).lean(),
      ]);

    await Promise.all(
      bloodRequests.map((request: any) =>
        this.syncRecipientFromBloodRequest(request),
      ),
    );

    const recipients = await this.recipientModel
      .find()
      .sort({ createdAt: -1 })
      .lean();

    this.requestsCache = requests.map((request: any) => ({
      id: String(request._id),
      requesterUserId: request.requesterUserId ? String(request.requesterUserId) : undefined,
      requesterName: request.requesterName,
      requesterEmail: request.requesterEmail,
      patient: request.patient,
      hospital: request.hospital,
      phone: request.phone ?? 'N/A',
      reason: request.reason ?? '',
      bloodType: request.bloodType,
      quantity: Number(request.quantity ?? 0),
      urgency: request.urgency,
      status: request.status,
      createdAt: new Date(request.createdAt).toISOString(),
    }));

    this.complaintsCache = complaints.map((complaint: any) => ({
      id: String(complaint._id),
      from: complaint.from,
      subject: complaint.subject,
      category: complaint.category,
      priority: complaint.priority,
      status: complaint.status,
      description: complaint.description ?? '',
      createdDate: new Date(complaint.createdAt).toISOString(),
      resolution: complaint.resolution,
      email: complaint.email,
      phone: complaint.phone,
    }));

    this.recipientsCache = recipients.map((recipient: any) => ({
      id: String(recipient._id),
      name: recipient.name,
      age:
        recipient.age !== undefined && recipient.age !== null
          ? Number(recipient.age)
          : undefined,
      gender: recipient.gender || undefined,
      bloodType: recipient.bloodType,
      hospital: recipient.hospital,
      city: recipient.city || undefined,
      phone: recipient.phone || undefined,
      status: recipient.status,
      requestDate:
        recipient.requestDate ?? new Date(recipient.createdAt).toISOString(),
    }));

    this.inventoryCache = inventory.map((item: any) => ({
      bloodType: item.bloodType,
      available: Number(item.available ?? 0),
      reserved: Number(item.reserved ?? 0),
      expired: Number(item.expired ?? 0),
      lastUpdated:
        item.lastUpdated ??
        new Date(item.updatedAt ?? item.createdAt).toISOString(),
    }));

    this.campaignsCache = campaigns.map((campaign: any) =>
      this.mapCampaign(campaign),
    );
  }

  private async syncRecipientFromAdminRequest(request: any) {
    const requestId = String(request._id);
    const status = request.status === 'Rejected' ? 'Inactive' : 'Active';

    await this.recipientModel
      .findOneAndUpdate(
        { sourceRequestId: requestId, sourceType: 'AdminRequest' },
        {
          name: request.patient,
          bloodType: request.bloodType,
          hospital: request.hospital,
          city: request.city || undefined,
          phone: request.phone || undefined,
          status,
          requestDate:
            request.createdAt?.toISOString?.() ??
            request.createdAt ??
            new Date().toISOString(),
          sourceRequestId: requestId,
          sourceType: 'AdminRequest',
        },
        { upsert: true, returnDocument: 'after' },
      )
      .lean();
  }

  private async syncRecipientFromBloodRequest(request: any) {
    const requestId = String(request._id);
    const status =
      request.status === 'Fulfilled' || request.status === 'Closed'
        ? 'Inactive'
        : 'Active';

    await this.recipientModel
      .findOneAndUpdate(
        { sourceRequestId: requestId, sourceType: 'BloodRequest' },
        {
          name: request.patientName ?? request.requesterName ?? 'Unknown',
          bloodType: request.bloodGroup,
          hospital: request.hospital,
          city: request.city || undefined,
          phone: request.contact || undefined,
          status,
          requestDate:
            request.createdAt?.toISOString?.() ??
            request.createdAt ??
            new Date().toISOString(),
          sourceRequestId: requestId,
          sourceType: 'BloodRequest',
        },
        { upsert: true, returnDocument: 'after' },
      )
      .lean();
  }

  private async ensureDefaultInventoryRows() {
    const now = new Date().toISOString();

    await Promise.all(
      BLOOD_TYPES.map((bloodType) =>
        this.inventoryModel
          .updateOne(
            { bloodType },
            {
              $setOnInsert: {
                bloodType,
                available: 0,
                reserved: 0,
                expired: 0,
                lastUpdated: now,
              },
            },
            { upsert: true },
          )
          .exec(),
      ),
    );
  }

  private getCampaignDonationBloodType(description?: string) {
    const match = description?.match(/Blood Group:\s*(AB[+-]|A[+-]|B[+-]|O[+-])/i);
    return match?.[1]?.toUpperCase();
  }

  private paginate<T>(items: T[], page = 1, limit = 10) {
    const safePage = Number.isFinite(page) && page > 0 ? page : 1;
    const safeLimit = Number.isFinite(limit) && limit > 0 ? limit : 10;
    const skip = (safePage - 1) * safeLimit;

    return {
      rows: items.slice(skip, skip + safeLimit),
      total: items.length,
      page: safePage,
      limit: safeLimit,
    };
  }

  private async buildDonationChart() {
    const months = Array.from({ length: 6 }, (_, index) => {
      const date = new Date();
      date.setMonth(date.getMonth() - (5 - index));
      date.setDate(1);
      return date;
    });

    const appointmentCounts = new Map<string, number>();
    const requestCounts = new Map<string, number>();

    const completedAppointments = await this.appointmentModel
      .find({ status: 'Completed' })
      .select('date createdAt')
      .lean();
    const bloodRequests = await this.requestModel
      .find()
      .select('createdAt')
      .lean();

    completedAppointments.forEach((appointment: any) => {
      const sourceDate = appointment.date ?? appointment.createdAt;
      if (!sourceDate) return;
      const monthKey = new Date(sourceDate).toISOString().slice(0, 7);
      appointmentCounts.set(monthKey, (appointmentCounts.get(monthKey) ?? 0) + 1);
    });

    bloodRequests.forEach((request: any) => {
      if (!request.createdAt) return;
      const monthKey = new Date(request.createdAt).toISOString().slice(0, 7);
      requestCounts.set(monthKey, (requestCounts.get(monthKey) ?? 0) + 1);
    });

    return months.map((date) => {
      const monthKey = date.toISOString().slice(0, 7);
      return {
        date: date.toISOString(),
        count: appointmentCounts.get(monthKey) ?? 0,
        requests: requestCounts.get(monthKey) ?? 0,
      };
    });
  }

  private async buildDemandChart() {
    const bloodTypes = ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'];
    const inventoryTotals = new Map<string, number>();
    const donorTotals = new Map<string, number>();

    this.inventoryCache.forEach((item) => {
      inventoryTotals.set(item.bloodType, Number(item.available ?? 0));
    });

    const donorDocs = await this.donorModel.find().select('bloodGroup').lean();
    donorDocs.forEach((doc: any) => {
      if (!doc.bloodGroup) return;
      donorTotals.set(doc.bloodGroup, (donorTotals.get(doc.bloodGroup) ?? 0) + 1);
    });

    const hasInventoryData = Array.from(inventoryTotals.values()).some((value) => value > 0);
    const sourceTotals = hasInventoryData ? inventoryTotals : donorTotals;

    return bloodTypes.map((bloodType) => ({
      bloodType,
      needed: sourceTotals.get(bloodType) ?? 0,
    }));
  }

  private buildNotifications() {
    const notifications = [
      ...this.inventoryCache
        .filter((item) => item.available < 10)
        .map((item) => ({
          id: `inventory-${item.bloodType}`,
          title: 'Low Blood Stock',
          message: `${item.bloodType} blood stock is critically low`,
          type: 'error' as const,
          read: false,
          createdAt: item.lastUpdated,
        })),
      ...this.requestsCache
        .filter((request) => request.status === 'Pending')
        .slice(0, 5)
        .map((request) => ({
          id: `request-${request.id}`,
          title: 'New Blood Request',
          message: `${request.hospital} requested ${request.bloodType} blood units`,
          type: 'warning' as const,
          read: false,
          createdAt: request.createdAt,
        })),
      ...this.complaintsCache
        .filter((complaint) => complaint.status === 'Pending')
        .slice(0, 5)
        .map((complaint) => ({
          id: `complaint-${complaint.id}`,
          title: 'Pending Complaint',
          message: complaint.subject,
          type: 'warning' as const,
          read: false,
          createdAt: complaint.createdDate,
        })),
    ].sort(
      (left, right) =>
        new Date(right.createdAt).getTime() -
        new Date(left.createdAt).getTime(),
    );

    return {
      notifications,
      unreadCount: notifications.filter((notification) => !notification.read)
        .length,
    };
  }

  private buildReportSummaries() {
    const totalRequests = this.requestsCache.length;
    const pendingRequests = this.requestsCache.filter(
      (request) => request.status === 'Pending',
    ).length;
    const totalUnits = this.inventoryCache.reduce(
      (sum, item) => sum + item.available,
      0,
    );
    const openComplaints = this.complaintsCache.filter(
      (complaint) => complaint.status === 'Pending',
    ).length;
    const hasData =
      totalRequests > 0 ||
      totalUnits > 0 ||
      this.complaintsCache.length > 0 ||
      this.campaignsCache.length > 0;

    if (!hasData) {
      return [];
    }

    return [
      {
        id: 'requests-summary',
        title: 'Request Summary Report',
        generatedDate: new Date().toISOString(),
        type: 'Requests',
        status: 'Completed',
      },
      {
        id: 'inventory-summary',
        title: 'Blood Inventory Report',
        generatedDate: new Date().toISOString(),
        type: 'Inventory',
        status: 'Completed',
      },
      {
        id: 'complaints-summary',
        title: 'Complaint Summary Report',
        generatedDate: new Date().toISOString(),
        type: 'Complaints',
        status: 'Completed',
      },
      {
        id: 'campaign-summary',
        title: 'Campaign Overview Report',
        generatedDate: new Date().toISOString(),
        type: 'Campaigns',
        status: 'Completed',
      },
    ].map((report) => ({
      ...report,
      status: report.status,
      content: `Requests: ${totalRequests}, Pending: ${pendingRequests}, Units: ${totalUnits}, Open complaints: ${openComplaints}`,
    }));
  }

  async getDashboardStats() {
    await this.refreshCaches();

    const [
      totalDonors,
      activeDonors,
      recentDonors,
      donationChart,
      demandChart,
    ] = await Promise.all([
      this.donorModel.countDocuments(),
      this.donorModel.countDocuments({ availability: true }),
      this.donorModel.find().sort({ createdAt: -1 }).limit(5).lean(),
      this.buildDonationChart(),
      this.buildDemandChart(),
    ]);

    const totalRequests = this.requestsCache.length;
    const pendingRequests = this.requestsCache.filter(
      (request) => request.status === 'Pending',
    ).length;
    const availableUnits = this.inventoryCache.reduce(
      (sum, item) => sum + item.available,
      0,
    );

    return {
      stats: {
        totalDonors,
        totalRequests,
        pendingRequests,
        availableUnits,
        activeDonors,
        inactiveDonors: Math.max(0, totalDonors - activeDonors),
      },
      recentDonors: recentDonors.map((donor: any) => ({
        _id: donor._id,
        name: donor.name,
        email: donor.email,
        phone: donor.phone,
        bloodType: donor.bloodGroup,
        city: donor.city,
        address: donor.address,
        status: donor.availability ? 'active' : 'inactive',
        image: donor.image,
        donationType: donor.donationType,
        rating: donor.rating,
      })),
      chartData: {
        donations: donationChart,
        requests: donationChart.map((point) => ({
          date: point.date,
          count: point.requests,
        })),
        demand: demandChart,
      },
    };
  }

  async getComplaints(page = 1, limit = 10) {
    await this.refreshCaches();
    const {
      rows,
      total,
      page: currentPage,
      limit: currentLimit,
    } = this.paginate(this.complaintsCache, page, limit);
    return { complaints: rows, total, page: currentPage, limit: currentLimit };
  }

  async getReports(page = 1, limit = 10) {
    await this.refreshCaches();
    const reports = this.buildReportSummaries();
    const {
      rows,
      total,
      page: currentPage,
      limit: currentLimit,
    } = this.paginate(reports, page, limit);
    return { reports: rows, total, page: currentPage, limit: currentLimit };
  }

  async getDonors(page = 1, limit = 10) {
    const [donors, total] = await Promise.all([
      this.donorModel
        .find()
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      this.donorModel.countDocuments(),
    ]);

    const donorIds = donors.map((donor: any) => donor.userId);
    const completedAppointments = donorIds.length
      ? await this.appointmentModel
          .find({
            userId: { $in: donorIds },
            status: 'Completed',
            hiddenForUserIds: { $ne: '' },
          })
          .select('userId date createdAt')
          .lean()
          .exec()
      : [];

    const appointmentsByUserId = completedAppointments.reduce(
      (map: Map<string, Array<{ date?: string; createdAt?: Date }>>, item: any) => {
        const key = String(item.userId);
        const current = map.get(key) ?? [];
        current.push(item);
        map.set(key, current);
        return map;
      },
      new Map<string, Array<{ date?: string; createdAt?: Date }>>(),
    );

    return {
      donors: donors.map((donor: any) => ({
        _id: donor._id,
        userId: donor.userId ? String(donor.userId) : undefined,
        name: donor.name,
        email: donor.email,
        phone: donor.phone,
        bloodType: donor.bloodGroup,
        city: donor.city,
        status: donor.availability ? 'Active' : 'Inactive',
        address: donor.address,
        donationType: donor.donationType,
        age: donor.age,
        gender: donor.gender,
        weight: donor.weight,
        height: donor.height,
        bmi: donor.bmi,
        medicalConditions: donor.medicalConditions,
        allergies: donor.allergies,
        availability: donor.availability,
        serviceFee: donor.serviceFee,
        image: donor.image,
        registrationDate: donor.createdAt ? new Date(donor.createdAt).toISOString() : new Date().toISOString(),
        lastDonation: donor.lastDonation
          ? new Date(donor.lastDonation).toISOString()
          : appointmentsByUserId.get(String(donor.userId))?.[0]
            ? new Date(
                appointmentsByUserId.get(String(donor.userId))?.[0].date ??
                appointmentsByUserId.get(String(donor.userId))?.[0].createdAt ??
                donor.createdAt,
              ).toISOString()
            : new Date(donor.createdAt ?? Date.now()).toISOString(),
        totalDonations: appointmentsByUserId.get(String(donor.userId))?.length ?? 0,
      })),
      total,
      page,
      limit,
    };
  }

  async createDonor(payload: {
    name: string;
    email: string;
    phone: string;
    bloodType: string;
    city?: string;
    address?: string;
  }) {
    return this.donorModel.create({
      userId: new Types.ObjectId(),
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      address: payload.address ?? payload.city ?? 'Unknown',
      city: payload.city ?? 'Unknown',
      bloodGroup: payload.bloodType,
      donationType: 'Blood',
      age: 30,
      weight: '70',
      gender: 'Other',
      availability: true,
      status: 'Free',
    });
  }

  async updateDonor(
    id: string,
    payload: {
      name?: string;
      email?: string;
      phone?: string;
      bloodType?: string;
      city?: string;
      address?: string;
      status?: 'Active' | 'Inactive';
    },
  ) {
    const donor = await this.donorModel.findById(id);
    if (!donor) {
      return null;
    }

    if (payload.name !== undefined) donor.name = payload.name;
    if (payload.email !== undefined) donor.email = payload.email;
    if (payload.phone !== undefined) donor.phone = payload.phone;
    if (payload.bloodType !== undefined) donor.bloodGroup = payload.bloodType;
    if (payload.city !== undefined) donor.city = payload.city;
    if (payload.address !== undefined) donor.address = payload.address;
    if (payload.status !== undefined)
      donor.availability = payload.status === 'Active';

    await donor.save();
    return donor;
  }

  async toggleDonorStatus(id: string) {
    const donor = await this.donorModel.findById(id);
    if (!donor) {
      return null;
    }

    donor.availability = !donor.availability;
    await donor.save();
    return donor;
  }

  async deleteDonor(id: string) {
    const result = await this.donorModel.deleteOne({ _id: id });
    return { deleted: result.deletedCount > 0 };
  }

  async getUsers(page = 1, limit = 10) {
    const safePage = Number.isFinite(page) && page > 0 ? page : 1;
    const safeLimit = Number.isFinite(limit) && limit > 0 ? limit : 10;

    const [users, total] = await Promise.all([
      this.userModel
        .find()
        .sort({ createdAt: -1 })
        .skip((safePage - 1) * safeLimit)
        .limit(safeLimit)
        .lean(),
      this.userModel.countDocuments(),
    ]);

    const userIds = users.map((user: any) => user._id);
    const donorDocs = userIds.length
      ? await this.donorModel
          .find({ userId: { $in: userIds } })
          .lean()
          .exec()
      : [];

    const donorByUserId = new Map(
      donorDocs.map((donor: any) => [String(donor.userId), donor]),
    );

    return {
      users: users.map((user: any) => {
        const donor = donorByUserId.get(String(user._id)) as any | undefined;
        const createdAt = user.createdAt ? new Date(user.createdAt).toISOString() : new Date().toISOString();
        const updatedAt = user.updatedAt ? new Date(user.updatedAt).toISOString() : createdAt;

        return {
          id: String(user._id),
          name: user.name,
          email: user.email,
          phone: donor?.phone ?? 'N/A',
          role: (user.role ?? 'user') as AdminUserRole,
          status: donor ? (donor.availability ? 'Active' : 'Inactive') : 'Active',
          registeredDate: createdAt,
          lastActive: donor?.lastDonation
            ? new Date(donor.lastDonation).toISOString()
            : updatedAt,
          bloodGroup: donor?.bloodGroup,
          city: donor?.city,
          image: donor?.image,
          donorProfile: donor
            ? {
                bloodGroup: donor.bloodGroup,
                donationType: donor.donationType,
                city: donor.city,
                address: donor.address,
                phone: donor.phone,
                image: donor.image,
                availability: donor.availability,
                lastDonation: donor.lastDonation,
                age: donor.age,
                gender: donor.gender,
                weight: donor.weight,
                height: donor.height,
                bmi: donor.bmi,
                medicalConditions: donor.medicalConditions,
                allergies: donor.allergies,
                createdAt: (donor as any).createdAt ? new Date((donor as any).createdAt).toISOString() : undefined,
                updatedAt: (donor as any).updatedAt ? new Date((donor as any).updatedAt).toISOString() : undefined,
              }
            : null,
        };
      }),
      total,
      page: safePage,
      limit: safeLimit,
    };
  }

  async getUserById(id: string) {
    const user = await this.userModel.findById(id).lean();
    if (!user) {
      return null;
    }

    const donor = await this.donorModel.findOne({ userId: id }).lean();

    const createdAt = (user as any).createdAt ? new Date((user as any).createdAt).toISOString() : new Date().toISOString();
    const updatedAt = (user as any).updatedAt ? new Date((user as any).updatedAt).toISOString() : createdAt;

    return {
      id: String(user._id),
      name: user.name,
      email: user.email,
      phone: donor?.phone ?? 'N/A',
      role: (user.role ?? 'user') as AdminUserRole,
      status: donor ? (donor.availability ? 'Active' : 'Inactive') : 'Active',
      registeredDate: createdAt,
      lastActive: donor?.lastDonation
        ? new Date(donor.lastDonation).toISOString()
        : updatedAt,
      bloodGroup: donor?.bloodGroup,
      city: donor?.city,
      image: donor?.image,
      donorProfile: donor
        ? {
            bloodGroup: donor.bloodGroup,
            donationType: donor.donationType,
            city: donor.city,
            address: donor.address,
            phone: donor.phone,
            image: donor.image,
            availability: donor.availability,
            lastDonation: donor.lastDonation,
            age: donor.age,
            gender: donor.gender,
            weight: donor.weight,
            height: donor.height,
            bmi: donor.bmi,
            medicalConditions: donor.medicalConditions,
            allergies: donor.allergies,
            createdAt: (donor as any).createdAt ? new Date((donor as any).createdAt).toISOString() : undefined,
            updatedAt: (donor as any).updatedAt ? new Date((donor as any).updatedAt).toISOString() : undefined,
          }
        : null,
    };
  }

  async updateUserRole(id: string, role: AdminUserRole) {
    const updated = await this.userModel
      .findByIdAndUpdate(id, { role }, { returnDocument: 'after' })
      .lean();

    if (!updated) {
      return null;
    }

    return this.getUserById(id);
  }

  async deleteUser(id: string) {
    const user = await this.userModel.findById(id).lean();
    if (!user) {
      return { deleted: false };
    }

    await Promise.all([
      this.donorModel.deleteOne({ userId: new Types.ObjectId(id) }),
      this.appointmentModel.deleteMany({ userId: new Types.ObjectId(id) }),
      this.requestModel.deleteMany({ requesterUserId: id }),
      this.userModel.deleteOne({ _id: id }),
    ]);

    await this.refreshCaches();
    return { deleted: true };
  }

  async getRequests(page = 1, limit = 10) {
    await this.refreshCaches();
    const {
      rows,
      total,
      page: currentPage,
      limit: currentLimit,
    } = this.paginate(this.requestsCache, page, limit);
    return { requests: rows, total, page: currentPage, limit: currentLimit };
  }

  async createRequest(payload: {
    requesterUserId?: string;
    requesterName?: string;
    requesterEmail?: string;
    patient: string;
    hospital: string;
    bloodType: string;
    quantity: number;
    urgency: string;
    phone?: string;
    reason?: string;
  }) {
    const created = await this.requestModel.create({
      requesterUserId: payload.requesterUserId,
      requesterName: payload.requesterName,
      requesterEmail: payload.requesterEmail,
      patient: payload.patient,
      hospital: payload.hospital,
      bloodType: payload.bloodType,
      quantity: payload.quantity,
      urgency: payload.urgency,
      phone: payload.phone ?? 'N/A',
      reason: payload.reason ?? '',
      status: 'Pending',
      source: payload.requesterName ? `Created by ${payload.requesterName}` : 'Admin request desk',
    });

    await this.syncRecipientFromAdminRequest(created);
    await this.refreshCaches();
    return created;
  }

  async updateRequest(
    id: string,
    payload: {
      requesterUserId?: string;
      requesterName?: string;
      requesterEmail?: string;
      patient?: string;
      hospital?: string;
      bloodType?: string;
      quantity?: number;
      urgency?: string;
      phone?: string;
      reason?: string;
    },
  ) {
    const updated = await this.requestModel
      .findByIdAndUpdate(
        id,
        {
          ...(payload.requesterUserId !== undefined
            ? { requesterUserId: payload.requesterUserId }
            : {}),
          ...(payload.requesterName !== undefined
            ? { requesterName: payload.requesterName }
            : {}),
          ...(payload.requesterEmail !== undefined
            ? { requesterEmail: payload.requesterEmail }
            : {}),
          ...(payload.patient !== undefined
            ? { patient: payload.patient }
            : {}),
          ...(payload.hospital !== undefined
            ? { hospital: payload.hospital }
            : {}),
          ...(payload.bloodType !== undefined
            ? { bloodType: payload.bloodType }
            : {}),
          ...(payload.quantity !== undefined
            ? { quantity: payload.quantity }
            : {}),
          ...(payload.urgency !== undefined
            ? { urgency: payload.urgency }
            : {}),
          ...(payload.phone !== undefined ? { phone: payload.phone } : {}),
          ...(payload.reason !== undefined ? { reason: payload.reason } : {}),
        },
        { returnDocument: 'after' },
      )
      .lean();

    if (updated) {
      await this.syncRecipientFromAdminRequest(updated);
    }
    await this.refreshCaches();
    return updated;
  }

  async updateRequestStatus(id: string, status: RequestStatus) {
    const updated = await this.requestModel
      .findByIdAndUpdate(id, { status }, { returnDocument: 'after' })
      .lean();
    if (updated) {
      await this.syncRecipientFromAdminRequest(updated);
    }
    await this.refreshCaches();
    return updated;
  }

  async deleteRequest(id: string) {
    const result = await this.requestModel.deleteOne({ _id: id });
    if (result.deletedCount > 0) {
      await this.recipientModel.deleteOne({
        sourceRequestId: id,
        sourceType: 'AdminRequest',
      });
    }
    await this.refreshCaches();
    return { deleted: result.deletedCount > 0 };
  }

  async getRecipients(page = 1, limit = 10) {
    await this.refreshCaches();
    const {
      rows,
      total,
      page: currentPage,
      limit: currentLimit,
    } = this.paginate(this.recipientsCache, page, limit);
    return { recipients: rows, total, page: currentPage, limit: currentLimit };
  }

  async createRecipient(payload: {
    name: string;
    age?: number;
    gender?: string;
    bloodType: string;
    hospital: string;
    city?: string;
    phone?: string;
    status?: RecipientStatus;
  }) {
    const created = await this.recipientModel.create({
      name: payload.name,
      age: payload.age ?? 30,
      gender: payload.gender ?? 'Other',
      bloodType: payload.bloodType,
      hospital: payload.hospital,
      city: payload.city ?? 'Unknown',
      phone: payload.phone ?? 'N/A',
      status: payload.status ?? 'Active',
      requestDate: new Date().toISOString(),
    });

    await this.refreshCaches();
    return created;
  }

  async updateRecipient(
    id: string,
    payload: {
      name?: string;
      age?: number;
      gender?: string;
      bloodType?: string;
      hospital?: string;
      city?: string;
      phone?: string;
      status?: RecipientStatus;
    },
  ) {
    const updated = await this.recipientModel
      .findByIdAndUpdate(
        id,
        {
          ...(payload.name !== undefined ? { name: payload.name } : {}),
          ...(payload.age !== undefined ? { age: payload.age } : {}),
          ...(payload.gender !== undefined ? { gender: payload.gender } : {}),
          ...(payload.bloodType !== undefined
            ? { bloodType: payload.bloodType }
            : {}),
          ...(payload.hospital !== undefined
            ? { hospital: payload.hospital }
            : {}),
          ...(payload.city !== undefined ? { city: payload.city } : {}),
          ...(payload.phone !== undefined ? { phone: payload.phone } : {}),
          ...(payload.status !== undefined ? { status: payload.status } : {}),
        },
        { returnDocument: 'after' },
      )
      .lean();

    await this.refreshCaches();
    return updated;
  }

  async toggleRecipientStatus(id: string) {
    const recipient = await this.recipientModel.findById(id).lean();
    if (!recipient) {
      return null;
    }

    const nextStatus: RecipientStatus =
      recipient.status === 'Active' ? 'Inactive' : 'Active';
    const updated = await this.recipientModel
      .findByIdAndUpdate(id, { status: nextStatus }, { returnDocument: 'after' })
      .lean();
    await this.refreshCaches();
    return updated;
  }

  async deleteRecipient(id: string) {
    const result = await this.recipientModel.deleteOne({ _id: id });
    await this.refreshCaches();
    return { deleted: result.deletedCount > 0 };
  }

  async getCampaigns(page = 1, limit = 10) {
    await this.refreshCaches();
    const {
      rows,
      total,
      page: currentPage,
      limit: currentLimit,
    } = this.paginate(this.campaignsCache, page, limit);
    return { campaigns: rows, total, page: currentPage, limit: currentLimit };
  }

  async getCampaignById(id: string) {
    const campaign = await this.campaignModel.findById(id).lean();
    if (!campaign) {
      return null;
    }

    return this.mapCampaign(campaign);
  }

  async joinCampaign(id: string) {
    const campaign = await this.campaignModel
      .findByIdAndUpdate(id, { $inc: { participantsCount: 1 } }, { returnDocument: 'after' })
      .lean();

    if (!campaign) {
      return null;
    }

    await this.refreshCaches();
    return this.mapCampaign(campaign);
  }

  async submitCampaignDonationIntent(
    campaignId: string,
    payload: {
      name: string;
      email?: string;
      phone: string;
      bloodGroup: string;
      preferredDate: string;
      notes?: string;
    },
  ) {
    const campaign = await this.campaignModel.findById(campaignId).lean();
    if (!campaign) {
      return null;
    }

    const complaint = await this.complaintModel.create({
      from: payload.name,
      subject: `Campaign Donation Intent - ${campaign.name}`,
      category: 'Campaign Donation',
      priority: 'Medium',
      status: 'Pending',
      description: [
        `Campaign: ${campaign.name}`,
        `Blood Group: ${payload.bloodGroup}`,
        `Preferred Date: ${payload.preferredDate}`,
        `Notes: ${payload.notes ?? 'N/A'}`,
      ].join('\n'),
      email: payload.email,
      phone: payload.phone,
    });

    const updatedCampaign = await this.campaignModel
      .findByIdAndUpdate(
        campaignId,
        { $inc: { participantsCount: 1 } },
        { returnDocument: 'after' },
      )
      .lean();

    await this.refreshCaches();
    return {
      complaintId: String((complaint as any)._id),
      campaign: updatedCampaign ? this.mapCampaign(updatedCampaign) : null,
    };
  }

  async getPublicReviews(limit = 12) {
    const safeLimit = Number.isFinite(limit) && limit > 0 ? limit : 12;
    const reviews = await this.reviewModel
      .find({ status: 'Approved' })
      .sort({ createdAt: -1 })
      .limit(safeLimit)
      .lean();

    return {
      reviews: reviews.map((review: any) => ({
        id: String(review._id),
        text: review.text,
        name: review.name,
        location: review.location ?? '',
        type: review.type ?? 'Donor',
        rating: Number(review.rating ?? 5),
        status: review.status,
        createdAt: review.createdAt,
      })),
    };
  }

  async submitReview(payload: {
    name: string;
    email?: string;
    rating: number;
    text: string;
    location?: string;
    type?: string;
  }) {
    const created = await this.reviewModel.create({
      name: payload.name,
      email: payload.email ?? '',
      rating: Math.min(5, Math.max(1, Number(payload.rating || 5))),
      text: payload.text,
      location: payload.location ?? '',
      type: payload.type ?? 'Donor',
    });

    return {
      success: true,
      reviewId: String((created as any)._id),
      message: 'Review submitted and waiting for admin approval.',
    };
  }

  async getAdminReviews(page = 1, limit = 10) {
    const safePage = Number.isFinite(page) && page > 0 ? page : 1;
    const safeLimit = Number.isFinite(limit) && limit > 0 ? limit : 10;

    const [reviews, total] = await Promise.all([
      this.reviewModel
        .find()
        .sort({ createdAt: -1 })
        .skip((safePage - 1) * safeLimit)
        .limit(safeLimit)
        .lean(),
      this.reviewModel.countDocuments(),
    ]);

    return {
      reviews: reviews.map((review: any) => ({
        id: String(review._id),
        name: review.name,
        email: review.email,
        rating: review.rating,
        text: review.text,
        location: review.location,
        type: review.type,
        status: review.status,
        createdAt: review.createdAt,
      })),
      total,
      page: safePage,
      limit: safeLimit,
    };
  }

  async updateReviewStatus(
    id: string,
    payload: { status: 'Pending' | 'Approved' | 'Rejected' },
  ) {
    return this.reviewModel
      .findByIdAndUpdate(id, { status: payload.status }, { returnDocument: 'after' })
      .lean();
  }

  async deleteReview(id: string) {
    const result = await this.reviewModel.deleteOne({ _id: id });
    return { deleted: result.deletedCount > 0 };
  }

  async getPublicExperts() {
    const experts = await this.expertModel
      .find({ status: 'Active' })
      .sort({ createdAt: -1 })
      .lean();

    return {
      experts: experts.map((expert: any) => ({
        id: String(expert._id),
        name: expert.name,
        title: expert.title,
        description: expert.description ?? '',
        image: expert.image ?? '',
        linkedin: expert.linkedin ?? '',
        twitter: expert.twitter ?? '',
        email: expert.email ?? '',
        status: expert.status,
      })),
    };
  }

  async getAdminExperts(page = 1, limit = 10) {
    const safePage = Number.isFinite(page) && page > 0 ? page : 1;
    const safeLimit = Number.isFinite(limit) && limit > 0 ? limit : 10;

    const [experts, total] = await Promise.all([
      this.expertModel
        .find()
        .sort({ createdAt: -1 })
        .skip((safePage - 1) * safeLimit)
        .limit(safeLimit)
        .lean(),
      this.expertModel.countDocuments(),
    ]);

    return {
      experts: experts.map((expert: any) => ({
        id: String(expert._id),
        name: expert.name,
        title: expert.title,
        description: expert.description,
        image: expert.image,
        linkedin: expert.linkedin,
        twitter: expert.twitter,
        email: expert.email,
        status: expert.status,
      })),
      total,
      page: safePage,
      limit: safeLimit,
    };
  }

  async createExpert(payload: {
    name: string;
    title: string;
    description?: string;
    image?: string;
    linkedin?: string;
    twitter?: string;
    email?: string;
    status?: 'Active' | 'Inactive';
  }) {
    return this.expertModel.create({
      name: payload.name,
      title: payload.title,
      description: payload.description ?? '',
      image: payload.image ?? '',
      linkedin: payload.linkedin ?? '',
      twitter: payload.twitter ?? '',
      email: payload.email ?? '',
      status: payload.status ?? 'Active',
    });
  }

  async updateExpert(
    id: string,
    payload: {
      name?: string;
      title?: string;
      description?: string;
      image?: string;
      linkedin?: string;
      twitter?: string;
      email?: string;
      status?: 'Active' | 'Inactive';
    },
  ) {
    return this.expertModel
      .findByIdAndUpdate(id, payload, { returnDocument: 'after' })
      .lean();
  }

  async deleteExpert(id: string) {
    const result = await this.expertModel.deleteOne({ _id: id });
    return { deleted: result.deletedCount > 0 };
  }

  async createCampaign(payload: {
    name: string;
    description?: string;
    location?: string;
    startDate?: string;
    endDate?: string;
    status?: 'Active' | 'Completed' | 'Upcoming';
    targetCount?: number;
  }) {
    const created = await this.campaignModel.create({
      name: payload.name,
      description: payload.description ?? '',
      location: payload.location ?? '',
      startDate: payload.startDate ?? '',
      endDate: payload.endDate ?? payload.startDate ?? '',
      status: payload.status ?? 'Upcoming',
      participantsCount: 0,
    });

    await this.refreshCaches();
    return created;
  }

  async updateCampaign(
    id: string,
    payload: {
      name?: string;
      description?: string;
      location?: string;
      startDate?: string;
      endDate?: string;
      status?: 'Active' | 'Completed' | 'Upcoming';
      targetCount?: number;
      participantsCount?: number;
    },
  ) {
    const updated = await this.campaignModel
      .findByIdAndUpdate(
        id,
        {
          ...(payload.name !== undefined ? { name: payload.name } : {}),
          ...(payload.description !== undefined
            ? { description: payload.description }
            : {}),
          ...(payload.location !== undefined
            ? { location: payload.location }
            : {}),
          ...(payload.startDate !== undefined
            ? { startDate: payload.startDate }
            : {}),
          ...(payload.endDate !== undefined
            ? { endDate: payload.endDate }
            : {}),
          ...(payload.status !== undefined ? { status: payload.status } : {}),
          ...(payload.targetCount !== undefined
            ? { targetCount: payload.targetCount }
            : {}),
          ...(payload.participantsCount !== undefined
            ? { participantsCount: payload.participantsCount }
            : {}),
        },
        { returnDocument: 'after' },
      )
      .lean();

    await this.refreshCaches();
    return updated;
  }

  async deleteCampaign(id: string) {
    const result = await this.campaignModel.deleteOne({ _id: id });
    await this.refreshCaches();
    return { deleted: result.deletedCount > 0 };
  }

  async getInventory() {
    await this.refreshCaches();
    return { inventory: this.inventoryCache };
  }

  async adjustInventoryUnits(bloodType: string, delta: number) {
    const existing = await this.inventoryModel.findOne({ bloodType }).lean();

    if (!existing && delta < 0) {
      return null;
    }

    if (!existing) {
      const created = await this.inventoryModel.create({
        bloodType,
        available: Math.max(0, delta),
        reserved: 0,
        expired: 0,
        lastUpdated: new Date().toISOString(),
      });

      await this.refreshCaches();
      return created;
    }

    const updated = await this.inventoryModel
      .findOneAndUpdate(
        { bloodType },
        {
          available: Math.max(0, Number(existing.available ?? 0) + delta),
          lastUpdated: new Date().toISOString(),
        },
        { returnDocument: 'after' },
      )
      .lean();

    await this.refreshCaches();
    return updated;
  }

  async getNotifications() {
    await this.refreshCaches();
    return this.buildNotifications();
  }

  async updateComplaintStatus(
    id: string,
    payload: { status: ComplaintStatus; resolution?: string },
  ) {
    const updated = await this.complaintModel
      .findByIdAndUpdate(
        id,
        {
          status: payload.status,
          ...(payload.resolution !== undefined
            ? { resolution: payload.resolution }
            : {}),
        },
        { returnDocument: 'after' },
      )
      .lean();

    await this.refreshCaches();
    return updated;
  }

  async deleteComplaint(id: string) {
    const result = await this.complaintModel.deleteOne({ _id: id });
    await this.refreshCaches();
    return { deleted: result.deletedCount > 0 };
  }

  async getCampaignDonationRequests(page = 1, limit = 10) {
    const safePage = Number.isFinite(page) && page > 0 ? page : 1;
    const safeLimit = Number.isFinite(limit) && limit > 0 ? limit : 10;

    const [rows, total] = await Promise.all([
      this.complaintModel
        .find({ category: 'Campaign Donation' })
        .sort({ createdAt: -1 })
        .skip((safePage - 1) * safeLimit)
        .limit(safeLimit)
        .lean(),
      this.complaintModel.countDocuments({ category: 'Campaign Donation' }),
    ]);

    return {
      requests: rows.map((item: any) => ({
        id: String(item._id),
        from: item.from,
        subject: item.subject,
        status:
          item.status === 'Resolved'
            ? 'Accepted'
            : item.status === 'Rejected'
              ? 'Rejected'
              : 'Pending',
        description: item.description ?? '',
        email: item.email,
        phone: item.phone,
        createdAt: item.createdAt,
      })),
      total,
      page: safePage,
      limit: safeLimit,
    };
  }

  async updateCampaignDonationRequestStatus(
    id: string,
    payload: { status: 'Pending' | 'Accepted' | 'Rejected' },
  ) {
    const existing = await this.complaintModel.findById(id).lean();

    if (!existing) {
      return null;
    }

    const mappedStatus =
      payload.status === 'Accepted'
        ? 'Resolved'
        : payload.status === 'Rejected'
          ? 'Rejected'
          : 'Pending';

    const updated = await this.complaintModel
      .findByIdAndUpdate(id, { status: mappedStatus }, { returnDocument: 'after' })
      .lean();

    const bloodType = this.getCampaignDonationBloodType(existing.description);
    if (bloodType && existing.status !== mappedStatus) {
      if (mappedStatus === 'Resolved') {
        await this.adjustInventoryUnits(bloodType, 1);
      } else if (existing.status === 'Resolved') {
        await this.adjustInventoryUnits(bloodType, -1);
      }
    }

    await this.refreshCaches();
    return updated;
  }

  async deleteCampaignDonationRequest(id: string) {
    const existing = await this.complaintModel.findById(id).lean();
    const result = await this.complaintModel.deleteOne({ _id: id });
    const bloodType = this.getCampaignDonationBloodType(existing?.description);
    if (result.deletedCount > 0 && existing?.status === 'Resolved' && bloodType) {
      await this.adjustInventoryUnits(bloodType, -1);
    }
    await this.refreshCaches();
    return { deleted: result.deletedCount > 0 };
  }

  async exportReports(format: 'json' | 'csv' = 'json') {
    const reports = this.buildReportSummaries();

    if (format === 'csv') {
      const header = 'id,title,type,status,generatedDate';
      const rows = reports.map(
        (report) =>
          `${report.id},"${report.title.replace(/"/g, '""')}",${report.type},${report.status},${report.generatedDate}`,
      );
      return { format: 'csv', content: [header, ...rows].join('\n') };
    }

    return { format: 'json', reports };
  }
}
