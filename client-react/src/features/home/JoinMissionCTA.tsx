"use client";

import React from 'react';
import GlobalCTA from '@/components/common/GlobalCTA';

const JoinMissionCTA = () => {
  return (
    <section className="py-8 bg-slate-50">
      <GlobalCTA
        title="Ready to Save a Life"
        highlightText="Today?"
        description="Your small act of kindness can make a huge difference. Join our mission and become a hero in someone's story."
        buttonText="Become a Donor"
        buttonLink="/donor-dashboard/profile"
      />
    </section>
  );
};

export default JoinMissionCTA;
