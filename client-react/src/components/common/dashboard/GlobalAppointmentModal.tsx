"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Clock, MapPin, ChevronRight, CheckCircle2, Search } from "lucide-react";
import { toast } from "sonner";

interface Appointment {
  id?: string | number; hospital: string; date: string; time: string;
  location: string; status: string; type: string;
}

interface Props {
  isOpen: boolean; onClose: () => void; title?: string;
  locations?: string[];
  times?: string[];
  onAppointmentScheduled: (appointment: Appointment) => void;
}

const defaultLocations = [
  "City General Hospital",
  "Red Cross Mobile Camp",
  "St. Mary's Medical Center",
  "Downtown Blood Bank",
];

const defaultTimes = ["09:00 AM", "10:00 AM", "11:00 AM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"];

export default function GlobalAppointmentModal({ isOpen, onClose, title = "Schedule Appointment", onAppointmentScheduled, locations = defaultLocations, times = defaultTimes }: Props) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ date: "", time: "", location: "", query: "" });

  const filteredLocations = locations.filter(loc => loc.toLowerCase().includes(formData.query.toLowerCase()));

  const handleClose = () => {
    setStep(1);
    setFormData({ date: "", time: "", location: "", query: "" });
    onClose();
  };

  const convertTo12h = (t: string) => {
    if (!t) return "";
    const [h, m] = t.split(":").map(Number);
    return `${((h + 11) % 12 + 1).toString().padStart(2, '0')}:${m.toString().padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`;
  };

  const handleNext = () => {
    if (step < 3) return setStep(step + 1);
    onAppointmentScheduled({
      hospital: formData.location,
      date: formData.date,
      time: formData.time,
      location: formData.location,
      status: "Pending",
      type: "Whole Blood"
    });
    toast.success("Appointment scheduled successfully");
    handleClose();
  };

  const isStepValid = step === 1 ? !!formData.location : step === 2 ? (!!formData.date && !!formData.time) : true;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={handleClose} className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
          <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="relative bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col max-h-[80vh]">
            <div className="flex items-center justify-between p-3 border-b border-gray-100">
              <div><h2 className="text-base font-bold text-[#1D3557]">{title}</h2><p className="text-xs text-gray-500">Step {step} of 3</p></div>
              <button onClick={handleClose} className="p-2 hover:bg-gray-100 rounded-full text-gray-400"><X size={18} /></button>
            </div>

            <div className={`p-6 flex-1 ${step === 3 ? 'overflow-y-hidden' : 'overflow-y-auto scrollbar-minimal'}`}>
              {step === 1 && (
                <div className="space-y-4">
                  <h3 className="font-semibold text-[#1D3557] flex items-center gap-2"><MapPin size={18} className="text-[#9F0712]" />Select Location</h3>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input type="text" value={formData.query} onChange={e => setFormData({ ...formData, query: e.target.value })} placeholder="Search locations..." className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#9F0712]" />
                  </div>
                  <div className="grid gap-2">
                    {filteredLocations.map(loc => (
                      <button key={loc} onClick={() => setFormData({ ...formData, location: loc })} className={`p-3 rounded-xl border text-left transition-all ${formData.location === loc ? "border-[#9F0712] bg-red-50 text-[#9F0712]" : "border-gray-200 hover:bg-gray-50"}`}>
                        <span className="font-medium text-sm">{loc}</span>
                      </button>
                    ))}
                  </div>
                  <input type="text" value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })} placeholder="Or type custom location..." className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#9F0712]" />
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <div className="space-y-3">
                    <h3 className="font-semibold text-[#1D3557] flex items-center gap-2"><Calendar size={18} className="text-[#9F0712]" />Select Date</h3>
                    <input type="date" value={formData.date} min={new Date().toISOString().split('T')[0]} onChange={e => setFormData({ ...formData, date: e.target.value })} className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:border-[#9F0712]" />
                  </div>
                  <div className="space-y-3">
                    <h3 className="font-semibold text-[#1D3557] flex items-center gap-2"><Clock size={18} className="text-[#9F0712]" />Select Time</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {times.map(t => (
                        <button key={t} onClick={() => setFormData({ ...formData, time: t })} className={`py-2 px-3 rounded-lg text-sm font-medium border transition-all ${formData.time === t ? "border-[#9F0712] bg-red-50 text-[#9F0712]" : "border-gray-200 hover:bg-gray-50"}`}>{t}</button>
                      ))}
                    </div>
                    <input type="time" onChange={e => setFormData({ ...formData, time: convertTo12h(e.target.value) })} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#9F0712]" />
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="text-center py-6 space-y-4">
                  <div className="w-14 h-14 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto"><CheckCircle2 size={32} /></div>
                  <h3 className="text-xl font-bold text-[#1D3557]">Confirmed!</h3>
                  <div className="bg-gray-50 p-4 rounded-xl text-left space-y-2 max-w-sm mx-auto">
                    {[ { icon: MapPin, val: formData.location }, { icon: Calendar, val: formData.date }, { icon: Clock, val: formData.time } ].map((item, i) => (
                      <p key={i} className="text-sm text-gray-600 flex items-center gap-2"><item.icon size={14} className="text-[#9F0712]" />{item.val}</p>
                    ))}
                  </div>
                  <p className="text-sm text-gray-500">Confirmation email sent to your registered address.</p>
                </div>
              )}
            </div>

            <div className="p-3 border-t border-gray-100 flex justify-between">
              {step > 1 && step < 3 && <button onClick={() => setStep(step - 1)} className="px-3 py-1 text-gray-600 font-medium">Back</button>}
              <button onClick={handleNext} disabled={!isStepValid} className="ml-auto px-4 py-1 bg-[#9F0712] text-white font-medium rounded-xl hover:bg-[#8a0610] disabled:opacity-50 flex items-center gap-2">
                {step === 3 ? "Done" : "Next"} {step < 3 && <ChevronRight size={14} />}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
