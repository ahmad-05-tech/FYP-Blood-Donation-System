"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Calendar as CalendarIcon } from "lucide-react";
import GlobalAppointmentModal from "@/components/common/dashboard/GlobalAppointmentModal";
import AppointmentCard from "@/features/donor-dashboard/donor-appointments/AppointmentCard";
import GlobalKPICard from "@/components/common/dashboard/GlobalKPICard";
import GlobalDashboardHeader from "@/components/common/dashboard/GlobalDashboardHeader";
import { toast } from "sonner";
import {
  useCancelDonorAppointmentMutation,
  useCreateDonorAppointmentMutation,
  useGetDonorAppointmentsQuery,
} from "@/store/features/donor/donorApi";

export default function AppointmentsPage() {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<{
    _id?: string;
    hospital: string;
    date: string;
    time: string;
    location: string;
    status: string;
    type: string;
  } | null>(null);
  const [pendingCancelAppointment, setPendingCancelAppointment] = useState<{
    _id?: string;
    hospital: string;
    date: string;
    time: string;
    location: string;
    status: string;
    type: string;
  } | null>(null);
  const { data, isLoading } = useGetDonorAppointmentsQuery();
  const [createAppointment, { isLoading: isCreating }] = useCreateDonorAppointmentMutation();
  const [cancelAppointment, { isLoading: isCancelling }] = useCancelDonorAppointmentMutation();

  const handleNewAppointment = async (newApt: {
    hospital: string;
    date: string;
    time: string;
    location: string;
    status: string;
    type: string;
  }) => {
    try {
      await createAppointment({
        hospital: newApt.hospital,
        date: newApt.date,
        time: newApt.time,
        location: newApt.location,
        type: newApt.type as 'Whole Blood' | 'Platelets' | 'Plasma' | 'Organ',
      }).unwrap();
      toast.success("Appointment booked successfully");
    } catch {
      toast.error("Failed to book appointment");
    }
  };

  const handleCancelAppointment = async (id: string) => {
    const appointment = [...(data?.upcomingAppointments ?? []), ...(data?.pastAppointments ?? [])].find((item) => item._id === id);
    if (!appointment) return;
    setPendingCancelAppointment(appointment);
  };

  const confirmCancelAppointment = async () => {
    if (!pendingCancelAppointment?._id) return;

    try {
      await cancelAppointment(pendingCancelAppointment._id).unwrap();
      toast.success("Appointment cancelled successfully");
      setPendingCancelAppointment(null);
    } catch {
      toast.error("Failed to cancel appointment");
    }
  };

  const stats = useMemo(() => {
    if (!data) {
      return [];
    }

    return data.stats.map((stat) => ({
      ...stat,
      icon: stat.title === 'Upcoming' ? CalendarIcon : stat.title === 'Completed' ? CalendarIcon : CalendarIcon,
    }));
  }, [data]);

  const appointments = activeTab === 'upcoming' ? data?.upcomingAppointments ?? [] : data?.pastAppointments ?? [];

  if (isLoading) {
    return <div className="min-h-[30vh] grid place-items-center text-gray-500 animate-pulse">Loading appointments...</div>;
  }

  return (
    <div className="space-y-6 pb-10">
      <GlobalAppointmentModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        locations={data?.locations}
        times={data?.times}
        onAppointmentScheduled={handleNewAppointment}
      />
      
      <GlobalDashboardHeader 
        title="My Appointments"
        description="Manage and track your donation appointments. Booking here means reserving a donation slot with a hospital, date, and time."
        action={
          <button 
            onClick={() => setIsModalOpen(true)}
            disabled={isCreating}
            className="px-6 py-2.5 bg-[#9F0712] hover:bg-[#8a0610] text-white font-semibold rounded-xl shadow-lg shadow-red-900/20 transition-all flex items-center gap-2"
          >
            <CalendarIcon size={18} />
            Book Appointment
          </button>
        }
      />

      {/* KPI Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <GlobalKPICard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            label={stat.label}
            icon={stat.icon}
            color={stat.color}
            index={index}
          />
        ))}
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab('upcoming')}
          className={`px-6 py-3 text-sm font-medium transition-all relative ${
            activeTab === 'upcoming' ? 'text-[#9F0712]' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Upcoming
          {activeTab === 'upcoming' && (
            <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#9F0712]" />
          )}
        </button>
        <button
          onClick={() => setActiveTab('past')}
          className={`px-6 py-3 text-sm font-medium transition-all relative ${
            activeTab === 'past' ? 'text-[#9F0712]' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Past History
          {activeTab === 'past' && (
            <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#9F0712]" />
          )}
        </button>
      </div>

      {/* Content */}
      <div className="space-y-4 pr-2">
        {appointments.map((apt, index) => (
          <AppointmentCard 
            key={apt._id ?? index} 
            apt={apt} 
            index={index} 
            activeTab={activeTab} 
            onViewDetails={setSelectedAppointment}
            onCancel={handleCancelAppointment}
          />
        ))}

        {/* Empty State */}
        {appointments.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl border border-gray-100 border-dashed">
            <p className="text-gray-500">{isCancelling ? 'Updating appointments...' : `No ${activeTab} appointments found.`}</p>
          </div>
        )}
      </div>

      {selectedAppointment && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center px-4 py-6 sm:px-6">
          <div className="w-full max-w-2xl max-h-[calc(100vh-3rem)] rounded-3xl bg-white shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Appointment Details</p>
                <h3 className="text-xl font-black text-slate-900 mt-1">{selectedAppointment.hospital}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAppointment(null)}
                className="rounded-full p-2 text-slate-500 hover:bg-slate-100 transition-colors"
                aria-label="Close appointment details"
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>

            <div className="px-6 py-5 overflow-y-auto space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: 'Hospital', value: selectedAppointment.hospital },
                  { label: 'Date', value: selectedAppointment.date },
                  { label: 'Time', value: selectedAppointment.time },
                  { label: 'Location', value: selectedAppointment.location },
                  { label: 'Type', value: selectedAppointment.type },
                  { label: 'Status', value: selectedAppointment.status },
                  { label: 'Booking ID', value: selectedAppointment._id ?? 'N/A' },
                ].map((detail) => (
                  <div key={detail.label} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{detail.label}</p>
                    <p className="mt-1 text-sm font-semibold text-slate-900 break-words">{detail.value}</p>
                  </div>
                ))}
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedAppointment(null)}
                  className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {pendingCancelAppointment && (
        <div className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-center justify-center px-4 py-6 sm:px-6">
          <div className="w-full max-w-md rounded-3xl bg-white shadow-2xl border border-slate-200 p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Confirm cancel</p>
            <h3 className="mt-2 text-xl font-black text-slate-900">Cancel this appointment?</h3>
            <p className="mt-3 text-sm text-slate-600">
              This will cancel your booking for {pendingCancelAppointment.hospital} on {pendingCancelAppointment.date}.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:justify-end">
              <button
                type="button"
                onClick={() => setPendingCancelAppointment(null)}
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Keep it
              </button>
              <button
                type="button"
                onClick={confirmCancelAppointment}
                disabled={isCancelling}
                className="inline-flex items-center justify-center rounded-xl bg-red-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-red-700 transition-colors disabled:opacity-60"
              >
                {isCancelling ? 'Cancelling...' : 'Yes, cancel it'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
