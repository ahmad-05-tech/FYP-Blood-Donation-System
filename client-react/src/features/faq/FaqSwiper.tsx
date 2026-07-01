"use client";

import React from 'react';
import { HelpCircle, Phone, Users } from 'lucide-react';
import GlobalSwiper, { Slide } from '@/components/common/GlobalSwiper';

const slides: Slide[] = [
  {
    id: 1,
    badge: (
      <span className="flex items-center gap-1">
        <HelpCircle size={14} />
        Help Center
      </span>
    ),
    title: "Frequently Asked Questions",
    subtitle: "Find answers to common questions about blood donation, eligibility, and the donation process.",
    bgImage: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
    button1: "Browse FAQs",
    button1Link: "/faq#faq-list",
    button2: "Contact Support",
    button2Link: "/contact"
  },
  {
    id: 2,
    badge: (
      <span className="flex items-center gap-1">
        <Users size={14} />
        For Donors
      </span>
    ),
    title: "Donor Eligibility & Safety",
    subtitle: "Learn about the requirements for donating blood and how we ensure your safety throughout the process.",
    bgImage: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
    button1: "Check Eligibility",
    button1Link: "/faq#faq-list",
    button2: "Learn More",
    button2Link: "/about"
  },
  {
    id: 3,
    badge: (
      <span className="flex items-center gap-1">
        <Phone size={14} />
        24/7 Support
      </span>
    ),
    title: "We Are Here To Help",
    subtitle: "Our support team is available around the clock to assist you with any urgent queries or concerns.",
    bgImage: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
    button1: "Contact Us",
    button1Link: "/contact",
    button2: "Live Chat",
    button2Link: "/chatbot"
  }
];

const FaqSwiper: React.FC = () => {
  return <GlobalSwiper slides={slides} buttonStyle="default" showIcon={false} />;
};

export default FaqSwiper;
