"use client";

import React, { useRef, useState } from 'react';
import { motion, Variants } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { sendEmail } from '@/lib/emailjs';
import { toast } from 'react-hot-toast';
import { publicConfig } from '@/lib/publicConfig';

// 4. Variants for the main cards (Form Card) - for internal stagger
const cardContainerVariants: Variants = {
  visible: {
    transition: {
      delayChildren: 0.1, // Start internal stagger slightly later
      staggerChildren: 0.08,
    },
  },
};

// 3. Variants for staggered items (inputs, list items)
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
};

// 5. Variants for the primary button (Send Message)
const buttonVariants: Variants = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 10,
    },
  },
  // Adding hover effect using whileHover
  hover: {
    scale: 1.02,
    boxShadow: "0 10px 15px -3px rgba(220, 38, 38, 0.4), 0 4px 6px -2px rgba(220, 38, 38, 0.2)",
  }
};

interface ContactFormProps {
  Icon: LucideIcon;
  UserIcon: LucideIcon;
  MailIcon: LucideIcon;
  HelpCircleIcon: LucideIcon;
  MessageSquareIcon: LucideIcon;
}

const ContactForm: React.FC<ContactFormProps> = ({ Icon, UserIcon, MailIcon, HelpCircleIcon, MessageSquareIcon }) => {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    const formData = new FormData(formRef.current);
    const fromName = formData.get('from_name');
    const replyTo = formData.get('reply_to');
    const phone = formData.get('phone');
    const subject = formData.get('subject');
    const message = formData.get('message');

    if (!fromName || !replyTo || !subject || !message) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsSending(true);

    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const endpointPath = publicConfig.contactMessages.endpointPath;
      const response = await fetch(`${apiUrl}${endpointPath}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: String(fromName).trim(),
          email: String(replyTo).trim(),
          phone: phone ? String(phone).trim() : undefined,
          subject: String(subject).trim(),
          message: String(message).trim(),
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit message. Please try again.');
      }

      const result = await sendEmail(formRef.current);
      if (!result.success) {
        toast.success('Message submitted successfully. Email relay is not configured.');
      } else {
        toast.success('Message submitted successfully.');
      }

      formRef.current.reset();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : 'Failed to submit message. Please try again.',
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <motion.div 
      className="bg-white rounded-xl shadow-lg overflow-hidden border border-slate-100 h-full"
      variants={cardContainerVariants} // Stagger container for internal elements
    >
      {/* Form Header (Animated Item 1) */}
      <motion.div 
        className="bg-red-600 p-5 text-white flex items-center gap-3"
        variants={itemVariants}
      >
        <Icon className="w-5 h-5 -rotate-60" />
        <div>
          <h3 className="font-bold text-lg">Send us a Message</h3>
          <p className="text-red-50 text-xs">We&apos;ll respond as soon as possible</p>
        </div>
      </motion.div>

      {/* Form Fields - Apply stagger to fields */}
      <form ref={formRef} onSubmit={handleSubmit} className="p-5 md:p-6 space-y-4">
        
        {/* Name (Animated Item 2) */}
        <motion.div className="relative" variants={itemVariants}>
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <UserIcon className="h-4 w-4 text-slate-400" />
          </div>
          <input
            name="from_name"
            type="text"
            className="block w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-lg leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600 text-sm transition-all"
            placeholder="Your Full Name"
          />
        </motion.div>

        {/* Email (Animated Item 3) */}
        <motion.div className="relative" variants={itemVariants}>
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <MailIcon className="h-4 w-4 text-slate-400" />
          </div>
          <input
            name="reply_to"
            type="email"
            className="block w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-lg leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600 text-sm transition-all"
            placeholder="Your Email Address"
          />
        </motion.div>

        <motion.div className="relative" variants={itemVariants}>
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <UserIcon className="h-4 w-4 text-slate-400" />
          </div>
          <input
            name="phone"
            type="text"
            className="block w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-lg leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600 text-sm transition-all"
            placeholder="Phone Number (Optional)"
          />
        </motion.div>



        {/* Subject (Animated Item 4) */}
        <motion.div className="relative" variants={itemVariants}>
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <HelpCircleIcon className="h-4 w-4 text-slate-400" />
          </div>
          <input
            name="subject"
            type="text"
            className="block w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-lg leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600 text-sm transition-all"
            placeholder="Subject"
          />
        </motion.div>

        {/* Message (Animated Item 5) */}
        <motion.div className="relative" variants={itemVariants}>
          <textarea
            name="message"
            rows={5}
            className="block w-full p-3 border border-slate-200 rounded-lg leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600 text-sm transition-all resize-none"
            placeholder="Your Message"
          />
          <div className="absolute bottom-3 right-3">
            <MessageSquareIcon className="h-3 w-3 text-slate-300" />
          </div>
        </motion.div>

        {/* Send Button (Animated Item 6 with Hover) */}
        <motion.button 
          type="submit"
          disabled={isSending}
          className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-70 disabled:cursor-not-allowed text-white font-bold py-3 rounded-lg shadow-md transition-all duration-300 flex items-center justify-center gap-2 text-sm mt-2"
          variants={buttonVariants}
          whileHover="hover"
        >
          <Icon className="w-3 h-3 -rotate-60" />
          {isSending ? 'Sending...' : 'Send Message'}
        </motion.button>

      </form>
    </motion.div>
  );
};

export default ContactForm;
