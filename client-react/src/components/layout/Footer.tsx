// components/Footer.tsx
'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Youtube,
  Heart,
} from 'lucide-react';

import logo from "../../../public/images/logo.png";

const Footer = () => {
  const quickLinks = [
    { label: 'About Blood Donation', href: '/about' },
    { label: 'FAQ & Safety', href: '/faq' },
    { label: 'AI Chatbot', href: '/chatbot' },
    { label: 'Browse Campaigns', href: '/campaigns' },
    { label: 'Contact Support', href: '/contact' },
  ];

  const emergencyContacts = [
    { icon: Phone, text: '+92 300 1234567' },
    { icon: Phone, text: '+92 333 9876543' },
    { icon: Mail, text: 'support@LifeFlow.com' },
    { icon: MapPin, text: 'Multan, Pakistan' },
  ];

  const partners = [
    { name: 'Nishter Hospital', href: '#' },
    { name: 'City Hospital', href: '#' },
    { name: 'Medicare Hospital', href: '#' },
    { name: 'THQ Dunyapur', href: '#' },
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'YouTube' },
  ];

  return (
    <footer className="relative bg-linear-to-br from-[#1D3557] via-[#162944] to-[#0f1f35] text-white pt-12 pb-8  overflow-hidden">

      {/* Top glow divider */}
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-[#A90619] to-transparent opacity-40" />

      <div className="max-w-7xl mx-auto px-6">

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-7 border-b border-white/10">

          {/* About Me Section */}
          <div>
            <Link
              href="/"
              className="inline-block mb-6 transition-transform active:scale-95"
            >
              <Image
                src={logo}
                alt="Logo"
                width={130}
                height={45}
                priority
                className="h-20 w-auto object-contain"
              />
            </Link>

            <h2 className="text-lg font-semibold mb-5 tracking-wide">About LifeFlow AI</h2>

            <p className="text-sm leading-relaxed text-white/80">
              LifeFlow AI helps hospitals and communities connect donors with recipients using intelligent blood matching, verified workflows, and rapid emergency coordination.
            </p>

            <div className="flex items-center gap-2 mt-5 text-sm text-[#ff6b81]">
              <Heart size={16} />
              <span>Built for real-time lifesaving impact.</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-lg font-semibold mb-5 tracking-wide">
              Quick Links
            </h2>
            <ul className="space-y-3 text-sm">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/80 hover:text-[#ff6b81] transition-all duration-300 hover:translate-x-1 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Emergency Services */}
          <div>
            <h2 className="text-lg font-semibold mb-5 tracking-wide">
              Emergency Services
            </h2>
            <ul className="space-y-4 text-sm">
              {emergencyContacts.map((contact, index) => {
                const Icon = contact.icon;
                return (
                  <li key={index} className="flex items-start gap-3 text-white/80">
                    <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
                      <Icon size={15} className="text-[#ff6b81]" />
                    </div>
                    <span>{contact.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Trusted Partners */}
          <div>
            <h2 className="text-lg font-semibold mb-5 tracking-wide">
              Trusted Partners
            </h2>
            <ul className="space-y-3 text-sm">
              {partners.map((partner) => (
                <li key={partner.name}>
                  <Link
                    href={partner.href}
                    className="text-white/80 hover:text-[#ff6b81] transition-all duration-300 hover:translate-x-1 inline-block"
                  >
                    {partner.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-4 gap-6">

          <p className="text-sm text-white/60 text-center md:text-left">
            © {new Date().getFullYear()} LifeFlow AI. All Rights Reserved.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <Link
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="p-2.5 rounded-full bg-white/10 backdrop-blur-md 
                    hover:bg-linear-to-r hover:from-[#A90619] hover:to-[#ff6b81]
                    transition-all duration-300 hover:scale-110"
                >
                  <Icon size={16} />
                </Link>
              );
            })}
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;