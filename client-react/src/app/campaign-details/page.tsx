"use client";

import { useMemo, useState } from "react";
import {
  Calendar,
  MapPin,
  Target,
  Users,
  ArrowLeft,
  HeartHandshake,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  useGetPublicCampaignByIdQuery,
  useSubmitCampaignDonateIntentMutation,
} from "@/store/features/campaign/campaignApi";
import { useAppSelector } from "@/store/hooks";

const statusStyle: Record<string, string> = {
  Active: "bg-emerald-100 text-emerald-700",
  Upcoming: "bg-sky-100 text-sky-700",
  Completed: "bg-slate-200 text-slate-700",
};

export default function CampaignDetailPage() {
  const params = useParams();
  const campaignId = params.id as string | undefined;
  const router = useRouter();
  const { accessToken, isHydrated } = useAppSelector((state) => state.auth);
  const user = useAppSelector((state) => state.auth.user);
  const [form, setForm] = useState({
    name: user?.name ?? "",
    email: user?.email ?? "",
    phone: "",
    bloodGroup: "O+",
    preferredDate: "",
    notes: "",
  });
  const [isFormOpen, setIsFormOpen] = useState(false);

  const { data, isLoading, refetch } = useGetPublicCampaignByIdQuery(campaignId ?? "", {
    skip: !campaignId,
  });
  const [submitIntent, { isLoading: isSubmitting }] =
    useSubmitCampaignDonateIntentMutation();

  const campaign = data?.campaign;

  const progress = useMemo(() => {
    if (!campaign || campaign.targetCount <= 0) {
      return 0;
    }
    return Math.min(100, Math.round((campaign.participantsCount / campaign.targetCount) * 100));
  }, [campaign]);

  const handleOpenForm = () => {
    if (!campaignId) {
      return;
    }

    if (isHydrated && !accessToken) {
      router.push(`/login?next=${encodeURIComponent(`/campaigns/${campaignId}`)}`);
      return;
    }

    setIsFormOpen(true);
  };

  const handleSubmitIntent = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!campaignId) {
      return;
    }

    try {
      await submitIntent({ id: campaignId, ...form }).unwrap();
      toast.success("Donation request submitted. The center will contact you soon.");
      setIsFormOpen(false);
      refetch();
    } catch {
      toast.error("Failed to submit donation request. Please try again.");
    }
  };

  if (isLoading) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-rose-50 to-white">
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500">
            Loading campaign details...
          </div>
        </section>
      </main>
    );
  }

  if (!campaign) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-rose-50 to-white">
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-4">
          <Link to="/campaigns" className="inline-flex items-center gap-2 text-sm text-rose-700 hover:text-rose-800">
            <ArrowLeft size={14} />
            Back to Campaigns
          </Link>
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
            Campaign not found.
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-rose-50 to-white">
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <Link to="/campaigns" className="inline-flex items-center gap-2 text-sm font-semibold text-rose-700 hover:text-rose-800">
          <ArrowLeft size={14} />
          Back to Campaigns
        </Link>

        <article className="mt-4 rounded-3xl border border-rose-100 bg-white p-6 sm:p-10 shadow-sm">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${statusStyle[campaign.status] ?? "bg-slate-100 text-slate-700"}`}>
                {campaign.status}
              </span>
              <h1 className="mt-3 text-3xl font-black text-slate-900">{campaign.name}</h1>
              <p className="mt-3 text-slate-600 max-w-3xl">
                {campaign.description || "Community blood donation campaign."}
              </p>
            </div>

            <button
              onClick={handleOpenForm}
              disabled={isSubmitting || campaign.status === "Completed"}
              className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-5 py-3 text-sm font-bold text-white hover:bg-rose-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
            >
              <HeartHandshake size={16} />
              {isSubmitting ? "Submitting..." : "Donate Blood"}
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
              <p className="text-xs uppercase tracking-wide text-slate-500">Location</p>
              <p className="mt-2 text-sm font-semibold text-slate-800 inline-flex items-center gap-2">
                <MapPin size={14} className="text-rose-500" />
                {campaign.location || "Location to be announced"}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
              <p className="text-xs uppercase tracking-wide text-slate-500">Campaign Dates</p>
              <p className="mt-2 text-sm font-semibold text-slate-800 inline-flex items-center gap-2">
                <Calendar size={14} className="text-rose-500" />
                {campaign.startDate || "TBA"}
                {campaign.endDate ? ` to ${campaign.endDate}` : ""}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
              <p className="text-xs uppercase tracking-wide text-slate-500">Participants</p>
              <p className="mt-2 text-sm font-semibold text-slate-800 inline-flex items-center gap-2">
                <Users size={14} className="text-rose-500" />
                {campaign.participantsCount} joined
              </p>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
              <p className="text-xs uppercase tracking-wide text-slate-500">Target</p>
              <p className="mt-2 text-sm font-semibold text-slate-800 inline-flex items-center gap-2">
                <Target size={14} className="text-rose-500" />
                {campaign.targetCount}
              </p>
            </div>
          </div>

          <div className="mt-7">
            <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-rose-600"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-slate-500">{progress}% target completed</p>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/donor"
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Find Donor
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Contact Organizer
            </Link>
          </div>

        </article>
      </section>

      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsFormOpen(false)}
          />
          <div className="relative z-10 w-full max-w-2xl rounded-2xl bg-white shadow-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-lg font-black text-slate-900">Donate Blood In This Campaign</h2>
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-500"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSubmitIntent} className="p-5 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  placeholder="Full name"
                />
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  placeholder="Email"
                />
                <input
                  required
                  value={form.phone}
                  onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  placeholder="Phone"
                />
                <select
                  value={form.bloodGroup}
                  onChange={(e) => setForm((prev) => ({ ...prev, bloodGroup: e.target.value }))}
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
                >
                  {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((group) => (
                    <option key={group} value={group}>{group}</option>
                  ))}
                </select>
                <input
                  required
                  type="date"
                  value={form.preferredDate}
                  onChange={(e) => setForm((prev) => ({ ...prev, preferredDate: e.target.value }))}
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm sm:col-span-2"
                />
                <textarea
                  value={form.notes}
                  onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm sm:col-span-2"
                  rows={3}
                  placeholder="Additional notes"
                />
              </div>

              <div className="flex items-center gap-3">
                <button type="submit" className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-bold text-white hover:bg-rose-700">
                  Submit Donation Request
                </button>
                <button type="button" onClick={() => setIsFormOpen(false)} className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
