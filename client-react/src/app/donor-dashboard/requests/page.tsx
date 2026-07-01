"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import BloodRequestCard from "@/features/donor-dashboard/donor-requests/BloodRequestCard";
import GlobalDashboardHeader from "@/components/common/dashboard/GlobalDashboardHeader";
import GlobalSummaryStats from "@/components/common/dashboard/GlobalSummaryStats";
import {
  useCreateDonorRequestMutation,
  useGetDonorRequestsQuery,
  useUpdateDonorRequestStatusMutation,
} from "@/store/features/donor/donorApi";
import type { BloodRequestItem } from "@/store/features/donor/donor.types";
import { useAppSelector } from "@/store/hooks";
import { toast } from "sonner";

type RequestTab = "received" | "created";

export default function RequestsPage() {
  const searchParams = useSearchParams();
  const intentCreate = searchParams.get("intent") === "create";
  const sharedRequestId = searchParams.get("sharedRequest");
  const sharedTabParam = searchParams.get("sharedTab");
  const { user } = useAppSelector((state) => state.auth);
  const { data, isLoading } = useGetDonorRequestsQuery();
  const [createDonorRequest, { isLoading: isCreating }] = useCreateDonorRequestMutation();
  const [updateRequestStatus, { isLoading: isUpdatingStatus }] =
    useUpdateDonorRequestStatusMutation();
  const [manualTab, setManualTab] = useState<RequestTab>(intentCreate ? "created" : "received");
  const [hasAutoFocusedSharedRequest, setHasAutoFocusedSharedRequest] = useState(false);
  const [justPostedMessage, setJustPostedMessage] = useState<string | null>(null);
  const [form, setForm] = useState({
    patientName: "",
    hospital: "",
    location: "",
    city: "",
    bloodGroup: "A+",
    units: "1",
    urgency: "High",
    contact: user?.email ?? "",
  });

  const receivedRequests = useMemo(() => data?.requests ?? [], [data?.requests]);
  const myRequests = useMemo(() => data?.myRequests ?? [], [data?.myRequests]);

  const sharedInReceived = useMemo(
    () => (sharedRequestId ? receivedRequests.some((req) => req.requestId === sharedRequestId) : false),
    [receivedRequests, sharedRequestId],
  );

  const sharedInCreated = useMemo(
    () => (sharedRequestId ? myRequests.some((req) => req.requestId === sharedRequestId) : false),
    [myRequests, sharedRequestId],
  );

  const sharedRequestFound = sharedInReceived || sharedInCreated;
  const activeTab: RequestTab = sharedInReceived
    ? "received"
    : sharedInCreated
    ? "created"
    : sharedTabParam === "created" || sharedTabParam === "received"
    ? sharedTabParam
    : manualTab;

  const stats = useMemo(() => data?.stats ?? [], [data?.stats]);

  useEffect(() => {
    if (!sharedRequestId || !sharedRequestFound || hasAutoFocusedSharedRequest) return;

    const timer = window.setTimeout(() => {
      const target = document.getElementById(`request-${sharedRequestId}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setHasAutoFocusedSharedRequest(true);
      }
    }, 180);

    return () => window.clearTimeout(timer);
  }, [sharedRequestFound, sharedRequestId, hasAutoFocusedSharedRequest, activeTab]);

  const handleInputChange = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleCreateRequest = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!form.hospital || !form.location || !form.city || !form.contact) {
      toast.error("Please complete hospital, location, city, and contact.");
      return;
    }

    try {
      await createDonorRequest({
        patientName: form.patientName || user?.name || "Family Member",
        hospital: form.hospital,
        location: form.location,
        city: form.city,
        bloodGroup: form.bloodGroup,
        units: Math.max(1, Number(form.units || "1")),
        urgency: form.urgency as "Critical" | "High" | "Moderate",
        contact: form.contact,
      }).unwrap();

      toast.success("Request posted successfully. The community can now respond.");
      setJustPostedMessage('Posted successfully. You can now track this request in "Requests You Created". Compatible donors in your city will see it in their received requests.');
      setForm((prev) => ({
        ...prev,
        patientName: "",
        hospital: "",
        location: "",
        city: "",
        bloodGroup: "A+",
        units: "1",
        urgency: "High",
      }));
      setManualTab("created");
    } catch {
      toast.error("Could not post request. Please try again.");
    }
  };

  const handleStatusUpdate = async (
    requestId: string,
    status: BloodRequestItem['status'],
  ) => {
    try {
      await updateRequestStatus({ requestId, status }).unwrap();
      toast.success(`Request marked as ${status}.`);
    } catch {
      toast.error('Could not update request status. Please try again.');
    }
  };

  if (isLoading && !sharedRequestId) {
    return (
      <div className="min-h-[40vh] grid place-items-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-3 border-gray-200 border-t-[#9F0712] rounded-full animate-spin"></div>
          <p className="text-gray-500 font-medium">Loading requests...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <GlobalDashboardHeader 
        title="Community Requests"
        description="One family-style network: receive nearby requests as a donor, and post your own request when someone you care about needs blood."
      />

      <GlobalSummaryStats 
        stats={stats} 
        progress={{ label: "Community Response Rate", value: 75 }} 
        className="mb-2"
      />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 bg-white border border-gray-150 rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow">
          {justPostedMessage && (
            <div className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900 font-medium">
              <p className="font-semibold mb-1">✓ Success!</p>
              {justPostedMessage}
            </div>
          )}

          {sharedRequestId && (
            <div
              className={`mb-5 rounded-xl border px-4 py-3 text-sm font-medium transition-all ${
                isLoading
                  ? 'border-blue-200 bg-blue-50 text-blue-900'
                  : sharedRequestFound
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-amber-200 bg-amber-50 text-amber-900'
              }`}
            >
              {isLoading ? (
                <>
                  <p className="font-semibold mb-1">⏳ Loading shared request...</p>
                  <p className="text-xs">We're fetching the request details for you.</p>
                </>
              ) : sharedRequestFound ? (
                <>
                  <p className="font-semibold mb-1">✓ Shared request found!</p>
                  <p className="text-xs">The request is highlighted below. Scroll to view the full details.</p>
                </>
              ) : (
                <>
                  <p className="font-semibold mb-1">⚠ Request not available</p>
                  <p className="text-xs">This request may be closed, out of your area, or not visible to your account. Check back soon for more requests.</p>
                </>
              )}
            </div>
          )}

          <div className="flex flex-wrap gap-2 mb-6 border-b border-gray-150 pb-4">
            <button
              onClick={() => setManualTab("received")}
              className={`px-5 py-2.5 text-sm font-semibold rounded-lg transition-all ${
                activeTab === "received"
                  ? "bg-[#1D3557] text-white shadow-md"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Received <span className="ml-1 font-bold">({receivedRequests.length})</span>
            </button>
            <button
              onClick={() => setManualTab("created")}
              className={`px-5 py-2.5 text-sm font-semibold rounded-lg transition-all ${
                activeTab === "created"
                  ? "bg-[#9F0712] text-white shadow-md"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Created <span className="ml-1 font-bold">({myRequests.length})</span>
            </button>
          </div>

          {activeTab === "received" ? (
            <>
              {isLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {[1, 2].map((i) => (
                    <div key={i} className="h-80 bg-gradient-to-br from-gray-100 to-gray-50 rounded-2xl border border-gray-200 animate-pulse"></div>
                  ))}
                </div>
              ) : receivedRequests.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {receivedRequests.map((req, index) => (
                    <BloodRequestCard
                      key={`received-${req.requestId}-${index}`}
                      req={req}
                      index={index}
                      mode="received"
                      onUpdateStatus={handleStatusUpdate}
                      isUpdating={isUpdatingStatus}
                      isHighlighted={sharedRequestId === req.requestId}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-gray-600 font-medium mb-2">No requests yet</p>
                  <p className="text-sm text-gray-500">Check back soon for compatible blood requests near your location</p>
                </div>
              )}
            </>
          ) : (
            <>
              {isLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {[1, 2].map((i) => (
                    <div key={i} className="h-80 bg-gradient-to-br from-gray-100 to-gray-50 rounded-2xl border border-gray-200 animate-pulse"></div>
                  ))}
                </div>
              ) : myRequests.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {myRequests.map((req, index) => (
                    <BloodRequestCard
                      key={`created-${req.requestId}-${index}`}
                      req={req}
                      index={index}
                      mode="created"
                      onUpdateStatus={handleStatusUpdate}
                      isUpdating={isUpdatingStatus}
                      isHighlighted={sharedRequestId === req.requestId}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  </div>
                  <p className="text-gray-600 font-medium mb-2">No requests created yet</p>
                  <p className="text-sm text-gray-500">Use the form on the right to create a blood request</p>
                </div>
              )}
            </>
          )}
        </div>

        <div className="bg-white border border-gray-150 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow h-fit sticky top-6">
          <h3 className="text-xl font-bold text-[#1D3557] mb-2">Create A Blood Request</h3>
          <p className="text-sm text-gray-600 mb-4">
            For patients, recipients, or family emergencies.
          </p>

          <div className="mb-5 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-xs text-blue-800 leading-relaxed space-y-1.5">
            <p className="font-bold text-blue-900">How it works:</p>
            <div className="space-y-1">
              <p className="flex gap-2"><span className="font-bold text-blue-600">1.</span> Post your request instantly</p>
              <p className="flex gap-2"><span className="font-bold text-blue-600">2.</span> Compatible donors in your city get notified</p>
              <p className="flex gap-2"><span className="font-bold text-blue-600">3.</span> Track responses & communicate directly</p>
            </div>
          </div>

          <form className="space-y-3" onSubmit={handleCreateRequest}>
            <input
              value={form.patientName}
              onChange={(e) => handleInputChange("patientName", e.target.value)}
              placeholder="Patient name (optional)"
              className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-[#1D3557] focus:ring-2 focus:ring-[#1D3557]/10 bg-gray-50/50 transition-all"
            />
            <input
              value={form.hospital}
              onChange={(e) => handleInputChange("hospital", e.target.value)}
              placeholder="Hospital name *"
              className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-[#1D3557] focus:ring-2 focus:ring-[#1D3557]/10 bg-gray-50/50 transition-all"
              required
            />
            <input
              value={form.location}
              onChange={(e) => handleInputChange("location", e.target.value)}
              placeholder="Address / area *"
              className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-[#1D3557] focus:ring-2 focus:ring-[#1D3557]/10 bg-gray-50/50 transition-all"
              required
            />
            <input
              value={form.city}
              onChange={(e) => handleInputChange("city", e.target.value)}
              placeholder="City *"
              className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-[#1D3557] focus:ring-2 focus:ring-[#1D3557]/10 bg-gray-50/50 transition-all"
              required
            />
            <div className="grid grid-cols-3 gap-2">
              <select
                value={form.bloodGroup}
                onChange={(e) => handleInputChange("bloodGroup", e.target.value)}
                className="border border-gray-200 rounded-lg px-2.5 py-2.5 text-sm outline-none focus:border-[#1D3557] focus:ring-2 focus:ring-[#1D3557]/10 bg-gray-50/50 transition-all"
              >
                {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((group) => (
                  <option key={group} value={group}>{group}</option>
                ))}
              </select>
              <input
                type="number"
                min={1}
                value={form.units}
                onChange={(e) => handleInputChange("units", e.target.value)}
                placeholder="Units"
                className="border border-gray-200 rounded-lg px-2.5 py-2.5 text-sm outline-none focus:border-[#1D3557] focus:ring-2 focus:ring-[#1D3557]/10 bg-gray-50/50 transition-all"
              />
              <select
                value={form.urgency}
                onChange={(e) => handleInputChange("urgency", e.target.value)}
                className="border border-gray-200 rounded-lg px-2.5 py-2.5 text-sm outline-none focus:border-[#1D3557] focus:ring-2 focus:ring-[#1D3557]/10 bg-gray-50/50 transition-all"
              >
                <option value="Critical">Critical</option>
                <option value="High">High</option>
                <option value="Moderate">Moderate</option>
              </select>
            </div>
            <input
              value={form.contact}
              onChange={(e) => handleInputChange("contact", e.target.value)}
              placeholder="Contact phone/email *"
              className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-[#1D3557] focus:ring-2 focus:ring-[#1D3557]/10 bg-gray-50/50 transition-all"
              required
            />

            <button
              type="submit"
              disabled={isCreating}
              className="w-full bg-gradient-to-r from-[#9F0712] to-[#8a0610] hover:from-[#8a0610] hover:to-[#7a050a] text-white text-sm font-semibold py-3 rounded-lg transition-all shadow-md hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isCreating ? "Posting request..." : "Post Request"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
