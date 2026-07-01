"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, Star, ChevronRight, Badge } from 'lucide-react';
import GlobalHeading from '@/components/common/GlobalHeading';
import ShareExperienceCard from './ShareExperienceCard';
import { useGetApprovedReviewsQuery } from '@/store/features/content/contentApi';

interface Testimonial {
  id: number;
  text: string;
  name: string;
  location: string;
  type: string;
  status: string;
  rating: number;
  image: string;
}

const TestimonialCard = ({ testimonial, isActive }: { testimonial: Testimonial; isActive: boolean }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    animate={isActive ? { opacity: 1, scale: 1 } : { opacity: 0.6, scale: 0.95 }}
    exit={{ opacity: 0, scale: 0.95 }}
    transition={{ duration: 0.5 }}
    className="group relative"
  >
    {/* Card Background with Gradient */}
    <div className="absolute -inset-0.5 bg-gradient-to-r from-red-500/20 to-pink-500/20 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />

    <div className="relative bg-gradient-to-br from-white to-slate-50 rounded-3xl shadow-xl hover:shadow-2xl p-8 sm:p-10 border border-slate-200 group-hover:border-red-200/80 transition-all duration-500 min-h-[420px] flex flex-col"
    >
      
      {/* Background Quote Icon */}
      <div className="absolute top-6 right-8 text-red-50/40 group-hover:text-red-100/60 transition-colors duration-500">
        <Quote fill="currentColor" className="w-16 h-16 sm:w-20 sm:h-20" />
      </div>

      {/* Verification Badge */}
      <div className="flex items-center gap-2 mb-6 relative z-10">
        <Badge size={16} className="text-emerald-600" />
        <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">
          {testimonial.status}
        </span>
      </div>

      {/* Stars */}
      <div className="flex gap-1.5 mb-6">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0 }}
            animate={isActive ? { scale: 1 } : { scale: 0.8 }}
            transition={{ delay: i * 0.05 }}
          >
            <Star
              key={i}
              className={`w-5 h-5 ${
                i < testimonial.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-200 fill-slate-200'
              }`}
            />
          </motion.div>
        ))}
      </div>

      {/* Quote Text */}
      <blockquote className="text-lg sm:text-xl text-slate-700 leading-relaxed mb-8 flex-grow relative z-10 font-medium">
        &quot;{testimonial.text}&quot;
      </blockquote>

      {/* Divider */}
      <div className="flex items-center gap-3 mb-6 relative z-10">
        <div className="flex-grow h-px bg-gradient-to-r from-slate-200 to-transparent group-hover:from-red-200 transition-all duration-500" />
        <div className="w-1.5 h-1.5 rounded-full bg-red-600 group-hover:bg-red-700 transition-colors duration-500" />
        <div className="flex-grow h-px bg-gradient-to-l from-slate-200 to-transparent group-hover:from-red-200 transition-all duration-500" />
      </div>

      {/* Author Info */}
      <div className="flex items-center gap-4 relative z-10">
        <div className="flex-shrink-0">
            <div className="w-14 h-14 rounded-full bg-red-100 text-red-700 border-2 border-red-100 group-hover:border-red-300 transition-all duration-500 group-hover:shadow-md group-hover:scale-110 grid place-items-center font-bold text-lg">
              {testimonial.name.charAt(0).toUpperCase()}
            </div>
        </div>
        <div className="flex-grow">
          <h4 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-red-600 transition-colors duration-500">
            {testimonial.name}
          </h4>
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-600 group-hover:text-slate-700 transition-colors">{testimonial.location}</p>
            <span className="text-xs font-semibold text-red-600 bg-red-50 group-hover:bg-red-100 px-2.5 py-1 rounded-full transition-colors">
              {testimonial.type}
            </span>
          </div>
        </div>
      </div>
    </div>
  </motion.div>
);

const Testimonials = () => {
  const { data } = useGetApprovedReviewsQuery({ limit: 12 });
  const testimonials: Testimonial[] =
    (data?.reviews ?? []).map((review, index) => ({
      id: index + 1,
      text: review.text,
      name: review.name,
      location: review.location || 'Unknown',
      type: review.type || 'Donor',
      status: 'Verified',
      rating: review.rating || 5,
      image: '',
    }));

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = useCallback(() => {
    if (testimonials.length === 0) {
      return;
    }
    const isLastSlide = currentIndex === testimonials.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  }, [currentIndex]);

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 6000);

    return () => clearInterval(interval);
  }, [nextSlide]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  }

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-slate-50 via-white to-slate-50 overflow-hidden relative">
      
      {/* Background Decorations */}
      <motion.div
        animate={{ opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-red-500/10 to-transparent rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <GlobalHeading
          badge="Community Voices"
          badgeIcon={Quote}
          title={<span>Success <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-700">Stories</span></span>}
          description="Hear from donors, recipients, and organizers who are making a real difference in our community."
          theme="light"
          className="mb-16"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {/* Carousel Section */}
          <div className="lg:col-span-2 flex flex-col justify-between">
            {/* Main Testimonial Display */}
            <div className="mb-10">
              {testimonials.length > 0 ? (
                <AnimatePresence mode="wait">
                  <TestimonialCard
                    key={testimonials[currentIndex].id}
                    testimonial={testimonials[currentIndex]}
                    isActive={true}
                  />
                </AnimatePresence>
              ) : (
                <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
                  No approved reviews yet. Submit your review and admin will approve it soon.
                </div>
              )}
            </div>

            {/* Pagination and Controls */}
            <div className="flex items-center justify-between">
              {/* Pagination Dots */}
              <div className="flex gap-3">
                {testimonials.map((_, index) => (
                  <motion.button
                    key={index}
                    onClick={() => goToSlide(index)}
                    whileHover={{ scale: 1.2, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 140, damping: 18 }}
                    className={`transition-all duration-500 ease-out rounded-full ${
                      index === currentIndex 
                        ? 'w-10 h-3 bg-gradient-to-r from-red-600 to-red-500 shadow-lg hover:shadow-2xl' 
                        : 'w-3 h-3 bg-slate-300 hover:bg-slate-400 hover:shadow-md'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>

              {/* Slide Counter */}
              <div className="text-sm font-semibold text-slate-600">
                {testimonials.length > 0 ? (
                  <>
                    <span className="text-red-600 font-bold">{currentIndex + 1}</span>
                    {' / '}
                    <span>{testimonials.length}</span>
                  </>
                ) : (
                  <span>0 / 0</span>
                )}
              </div>
            </div>
          </div>

          {/* Share Experience Card */}
          <div className="lg:col-span-1 h-full">
            <ShareExperienceCard />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;