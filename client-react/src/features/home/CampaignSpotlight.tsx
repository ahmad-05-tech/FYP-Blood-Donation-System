"use client";

import { ArrowRight, HeartHandshake, Megaphone } from "lucide-react";
import { Link } from "react-router-dom";
import { useGetPublicCampaignsQuery } from "@/store/features/campaign/campaignApi";

const CampaignSpotlight = () => {
  const { data } = useGetPublicCampaignsQuery({ page: 1, limit: 3 });
  const campaigns = data?.campaigns ?? [];

  if (campaigns.length === 0) {
    return null;
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="rounded-3xl border border-rose-100 bg-gradient-to-br from-white to-rose-50 p-6 sm:p-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <p className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-rose-600 font-bold">
              <Megaphone size={14} />
              Campaign Section
            </p>
            <h2 className="mt-3 text-2xl sm:text-3xl font-black text-slate-900">
              Ongoing And Upcoming Blood Drives
            </h2>
            <p className="mt-2 text-slate-600 max-w-2xl">
              Explore featured community campaigns and participate as a donor.
            </p>
          </div>

          <Link
            to="/campaigns"
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white hover:bg-slate-800 transition-colors"
          >
            View All Campaigns
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-4">
          {campaigns.map((campaign) => (
            <article
              key={campaign.id}
              className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
            >
              <h3 className="text-lg font-black text-slate-900">{campaign.name}</h3>
              <p className="mt-2 text-sm text-slate-600 line-clamp-3">
                {campaign.description || "Blood donation drive for local hospitals."}
              </p>
              <p className="mt-3 text-xs font-semibold text-slate-500">
                {campaign.location || "Location TBA"}
              </p>
              <div className="mt-4 flex items-center justify-between text-sm text-slate-600">
                <span>{campaign.participantsCount} joined</span>
                <span>Target {campaign.targetCount}</span>
              </div>
              <Link
                to={`/campaigns/${campaign.id}`}
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-rose-600 px-4 py-2 text-sm font-bold text-white hover:bg-rose-700 transition-colors"
              >
                <HeartHandshake size={14} />
                View Campaign
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CampaignSpotlight;
