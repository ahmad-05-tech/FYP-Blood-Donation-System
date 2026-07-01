"use client";

import React from 'react';
import { Droplet, MapPin, Calendar, Users } from 'lucide-react';
import { useAppSelector } from '@/store/hooks';
import GlobalSwiper, { Slide } from '@/components/common/GlobalSwiper';

const HomeSwiper: React.FC = () => {
  const { accessToken, user, isHydrated } = useAppSelector((state) => state.auth);
  const profileHref = user?.role === 'admin' ? '/admin/overview' : '/donor-dashboard/profile';
  const appointmentsHref = isHydrated && accessToken ? '/donor-dashboard/appointments' : '/login?returnUrl=/donor-dashboard/appointments';
  const joinHref = isHydrated && accessToken ? profileHref : '/signup?returnUrl=/donor-dashboard/profile';

  const slides: Slide[] = [
    {
      id: 1,
      badge: (
        <span className="flex items-center gap-1">
          <Droplet size={14} />
          Donate Blood
        </span>
      ),
      title: "Donate Blood, Power an AI Lifeline",
      subtitle: "Your donation enters a smart matching network that connects compatible donors and urgent recipients faster.",
      bgImage: 'https://images.unsplash.com/photo-1617155093730-a8bf47be792d?auto=format&fit=crop&w=1920&q=90',
      button1: "Donate Now",
      button1Link: "/donor",
      button2: "Learn More",
      button2Link: "/about"
    },
    {
      id: 2,
      badge: (
        <span className="flex items-center gap-1">
          <MapPin size={14} />
          Find Center
        </span>
      ),
      title: "Find the Best Donation Route",
      subtitle: "Use guided location matching to identify nearby centers and campaigns with current demand.",
      bgImage: 'https://images.unsplash.com/photo-1727091506038-5451111dc2fb?auto=format&fit=crop&w=1920&q=90',
      button1: "Find Location",
      button1Link: "/contact",
      button2: "Schedule Visit",
      button2Link: appointmentsHref
    },
    {
      id: 3,
      badge: (
        <span className="flex items-center gap-1">
          <Calendar size={14} />
          Events
        </span>
      ),
      title: "Smart Campaign Intelligence",
      subtitle: "Discover data-driven campaigns prioritized by shortage trends, blood groups, and emergency needs.",
      bgImage: 'https://plus.unsplash.com/premium_photo-1723044801225-c749a38fa464?auto=format&fit=crop&w=1920&q=90',
      button1: "View Events",
      button1Link: "/campaigns",
      button2: "Browse Donors",
      button2Link: "/donor"
    },
    {
      id: 4,
      badge: (
        <span className="flex items-center gap-1">
          <Users size={14} />
          Community
        </span>
      ),
      title: "Join a Trusted Donor Community",
      subtitle: "Collaborate with hospitals, volunteers, and recipients through one transparent, secure platform.",
      bgImage: 'https://images.unsplash.com/photo-1748261348213-62f4c399bb72?auto=format&fit=crop&w=1920&q=90',
      button1: "Join Now",
      button1Link: joinHref,
      button2: "Volunteer",
      button2Link: "/contact"
    }
  ];

  return <GlobalSwiper slides={slides} buttonStyle="default" showIcon={false} />;
};

export default HomeSwiper;
