"use client";

import React from 'react';
import { Mail, Users, Handshake, Heart } from 'lucide-react';
import GlobalSwiper, { Slide } from '@/components/common/GlobalSwiper';

const slides: Slide[] = [
  {
    id: 1,
    badge: (
      <span className="flex items-center gap-1">
        <Mail size={14} />
        Get In Touch
      </span>
    ),
    title: "We'd love to hear from you",
    subtitle: "Whether it's about donations, receipts, or support — our team is here to help you. We reply within 24 hours.",
    bgImage: 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=75&fm=webp',
    button1: "Donate Now",
    button1Link: "/donor",
    button2: "Get Started",
    button2Link: "/signup"
  },
  {
    id: 2,
    badge: (
      <span className="flex items-center gap-1">
        <Users size={14} />
        Community
      </span>
    ),
    title: "Join Our Volunteer Network",
    subtitle: "Become part of our growing family of volunteers and make a real difference in people's lives.",
    bgImage: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1920&q=90',
    button1: "Become Volunteer",
    button1Link: "/signup",
    button2: "Join Now",
    button2Link: "/signup"
  },
  {
    id: 3,
    badge: (
      <span className="flex items-center gap-1">
        <Handshake size={14} />
        Partnership
      </span>
    ),
    title: "Partner With Us",
    subtitle: "Collaborate with our organization to create lasting impact through strategic partnerships.",
    bgImage: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=75&fm=webp',
    button1: "Corporate Partnership",
    button1Link: "/contact",
    button2: "Learn More",
    button2Link: "/about"
  },
  {
    id: 4,
    badge: (
      <span className="flex items-center gap-1">
        <Heart size={14} />
        Support
      </span>
    ),
    title: "Make a Difference Today",
    subtitle: "Your contribution helps us provide essential services to those who need it most.",
    bgImage: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=1920&q=90",
    button1: "Donate Now",
    button1Link: "/donor",
    button2: "Our Impact",
    button2Link: "/about"
  }
];

const ContactSwiper: React.FC = () => {
  // Preload images removed because Next/Image handles it with priority on first slide
  
  return <GlobalSwiper slides={slides} buttonStyle="default" showIcon={false} />;
};

export default ContactSwiper;
