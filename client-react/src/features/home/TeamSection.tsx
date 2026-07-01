"use client";

import React from 'react';
import Image from 'next/image';
import { Linkedin, Twitter, Mail, Stethoscope } from 'lucide-react';
import { motion } from 'framer-motion';
import GlobalHeading from '@/components/common/GlobalHeading';
import { useGetPublicExpertsQuery } from '@/store/features/content/contentApi';

const TeamSection = () => {
  const { data } = useGetPublicExpertsQuery();
  const teamMembers = data?.experts ?? [];

  if (teamMembers.length === 0) {
    return null;
  }

  return (
    <section className="py-8 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <GlobalHeading
          badge="Our Team"
          badgeIcon={Stethoscope}
          title={<span>Meet Our <span className="text-red-600">Medical Experts</span></span>}
          description="Our team of dedicated professionals ensures every donation is safe and reaches those in need."
          className="mb-12"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg overflow-hidden group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative h-64 w-full overflow-hidden">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/60 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="flex gap-4">
                    {member.linkedin ? <a href={member.linkedin} target="_blank" rel="noreferrer" className="text-white hover:text-red-400 transition-colors"><Linkedin size={20} /></a> : null}
                    {member.twitter ? <a href={member.twitter} target="_blank" rel="noreferrer" className="text-white hover:text-red-400 transition-colors"><Twitter size={20} /></a> : null}
                    {member.email ? <a href={`mailto:${member.email}`} className="text-white hover:text-red-400 transition-colors"><Mail size={20} /></a> : null}
                  </div>
                </div>
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-slate-900">{member.name}</h3>
                <span className="text-red-600 text-sm font-semibold uppercase tracking-wider block mt-1 mb-3">
                  {member.title}
                </span>
                <p className="text-slate-600 text-sm">
                  {member.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
