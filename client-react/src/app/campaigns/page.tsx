"use client";

import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Calendar, MapPin, Users, Target, HeartHandshake } from "lucide-react";
import { Link } from "react-router-dom";
import { useAppSelector } from "@/store/hooks";
import { useGetPublicCampaignsQuery } from "@/store/features/campaign/campaignApi";

const toUiStatus = (status: string) => {
  if (status === "Active") return "Live";
  if (status === "Completed") return "Completed";
  return "Upcoming";
};

const statusClasses: Record<string, string> = {
  Live: "bg-emerald-100 text-emerald-700",
  Upcoming: "bg-sky-100 text-sky-700",
  Completed: "bg-slate-200 text-slate-700",
};

export default function PublicCampaignsPage() {
  const navigate = useNavigate();
  const { accessToken, isHydrated } = useAppSelector((state) => state.auth);
  const { data, isLoading } = useGetPublicCampaignsQuery({ page: 1, limit: 24 });
  const campaigns = data?.campaigns ?? [];
  const firstCampaignHref = campaigns[0] ? `/campaigns/${campaigns[0].id}` : "/campaigns";
  const donateCampaignHref = isHydrated && accessToken ? firstCampaignHref : "/signup?returnUrl=/campaigns";

  // Redirect unauthenticated users to login
  useEffect(() => {
    if (isHydrated && !accessToken) {
      navigate("/login?returnUrl=/campaigns");
    }
  }, [isHydrated, accessToken, navigate]);

  if (isHydrated && !accessToken) {
    return null; // Prevent rendering while redirecting
  }

  const totalParticipants = campaigns.reduce(
    (sum, campaign) => sum + Number(campaign.participantsCount || 0),
    0,
  );

  return (
    <main className="min-h-screen bg-gradient-to-b from-rose-50 to-white">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="mb-10 rounded-3xl border border-rose-100 bg-white/90 backdrop-blur p-7 sm:p-10 shadow-sm">
          <p className="text-xs font-bold tracking-[0.2em] text-rose-600 uppercase">Campaigns</p>
          <h1 className="mt-3 text-3xl sm:text-4xl font-black text-slate-900">
            Join Blood Donation Drives Near You
          </h1>
          <p className="mt-3 text-slate-600 max-w-3xl">
            Browse active and upcoming blood donation campaigns. You can participate as a donor or connect with donors for urgent needs.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to={donateCampaignHref}
              className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-5 py-3 text-sm font-bold text-white hover:bg-rose-700 transition-colors"
            >
              <HeartHandshake size={16} />
              Donate In A Campaign
            </Link>
            <Link
              to="/donor"
              className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-white px-5 py-3 text-sm font-bold text-rose-700 hover:bg-rose-50 transition-colors"
            >
              Request Blood
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
              <p className="text-xs uppercase tracking-wide text-slate-500">Total Campaigns</p>
              <p className="text-2xl font-black text-slate-900">{data?.total ?? campaigns.length}</p>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
              <p className="text-xs uppercase tracking-wide text-slate-500">Live Campaigns</p>
              <p className="text-2xl font-black text-slate-900">{campaigns.filter((c) => c.status === "Active").length}</p>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
              <p className="text-xs uppercase tracking-wide text-slate-500">Participants</p>
              <p className="text-2xl font-black text-slate-900">{totalParticipants}</p>
            </div>
          </div>
        </div>

        {isLoading ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500">
            Loading campaigns...
          </div>
        ) : campaigns.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
            No campaigns are available right now.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {campaigns.map((campaign) => {
              const progress = Math.min(
                100,
                campaign.targetCount > 0
                  ? Math.round((campaign.participantsCount / campaign.targetCount) * 100)
                  : 0,
              );

              const uiStatus = toUiStatus(campaign.status);

              return (
                <article
                  key={campaign.id}
                  className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between">
                    <span className={`rounded-full px-3 py-1 text-xs font-bold ${statusClasses[uiStatus]}`}>
                      {uiStatus}
                    </span>
                    <span className="text-xs text-slate-500">{campaign.startDate || "TBA"}</span>
                  </div>

                  <h2 className="mt-4 text-xl font-black text-slate-900 leading-tight">
                    {campaign.name}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 line-clamp-3">
                    {campaign.description || "Community blood donation drive."}
                  </p>

                  <div className="mt-4 space-y-2 text-sm text-slate-600">
                    <div className="flex items-center gap-2">
                      <MapPin size={14} className="text-rose-500" />
                      <span>{campaign.location || "Location to be announced"}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar size={14} className="text-rose-500" />
                      <span>
                        {campaign.startDate || "TBA"}
                        {campaign.endDate ? ` to ${campaign.endDate}` : ""}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users size={14} className="text-rose-500" />
                      <span>{campaign.participantsCount} joined</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Target size={14} className="text-rose-500" />
                      <span>Target {campaign.targetCount}</span>
                    </div>
                  </div>

                  <div className="mt-4">
                    <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-rose-600"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <p className="mt-2 text-xs text-slate-500">{progress}% progress</p>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-2">
                    <Link
                      to={`/campaigns/${campaign.id}`}
                      className="inline-flex items-center justify-center rounded-xl bg-rose-600 px-3 py-2.5 text-sm font-bold text-white hover:bg-rose-700 transition-colors"
                    >
                      Donate
                    </Link>
                    <Link
                      to="/donor"
                      className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors"
                    >
                      Find Donor
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
