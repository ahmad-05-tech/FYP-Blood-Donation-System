"use client";

import { useState } from 'react';
import { ChevronDown, ClipboardList, HandHeart, Building2, Wrench, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import GlobalHeading from '@/components/common/GlobalHeading';

const FAQ = () => {
  const [activeCategory, setActiveCategory] = useState('process');
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const categories = [
    { id: 'process', name: 'The Process', icon: ClipboardList },
    { id: 'eligibility', name: 'Eligibility & Frequency', icon: HandHeart },
    { id: 'safety', name: 'Safety & Comfort', icon: Building2 },
    { id: 'preparation', name: 'Preparation & Tips', icon: Wrench },
  ];

  const faqData: Record<string, { id: number; question: string; answer: string }[]> = {
    process: [
      {
        id: 1,
        question: 'How does the donation process work?',
        answer: 'It involves four simple steps: registration, a brief health screening, the actual donation (8–10 minutes), and a 15-minute recovery with snacks.',
      },
      {
        id: 2,
        question: 'How long does the entire visit take?',
        answer: 'While the blood collection is fast, the entire process—including check-in and recovery—takes about **one hour**.',
      },
      {
        id: 3,
        question: 'What happens to my blood after donating?',
        answer: 'It is tested, typed, and often separated into red cells, plasma, and platelets to help up to three different patients.',
      },
      {
        id: 4,
        question: 'What should I do immediately after donating?',
        answer: 'Drink plenty of fluids, keep your bandage on for several hours, and avoid heavy lifting or vigorous exercise for the rest of the day.',
      },
    ],
    eligibility: [
      {
        id: 5,
        question: 'Who is eligible to donate blood?',
        answer: 'Generally, anyone in good health who is at least 17 years old (16 with consent) and weighs at least 110 lbs (50 kg).',
      },
      {
        id: 6,
        question: 'How often can I donate whole blood?',
        answer: 'You can donate whole blood every **56 days**, which allows your body enough time to fully replenish your red blood cell count.',
      },
      {
        id: 7,
        question: 'Can I donate if I have a tattoo or piercing?',
        answer: 'Yes, as long as the tattoo or piercing was performed in a regulated facility using sterile needles. Otherwise, a brief waiting period may apply.',
      },
      {
        id: 8,
        question: 'Can I donate if I am taking medication?',
        answer: 'Most medications do not disqualify you, but you should provide a list of your current prescriptions during your health screening for confirmation.',
      },
    ],
    safety: [
      {
        id: 9,
        question: 'Is the donation process safe?',
        answer: 'Yes. Every donation uses a brand-new, sterile, disposable needle that is discarded immediately after a single use.',
      },
      {
        id: 10,
        question: 'Does giving blood hurt?',
        answer: 'You will feel a brief "pinch" when the needle is first inserted, but the rest of the process is typically painless and comfortable.',
      },
      {
        id: 11,
        question: 'Will I feel weak after donating?',
        answer: 'Most people feel fine. Any temporary lightheadedness is usually resolved by drinking fluids and eating the provided snack during recovery.',
      },
      {
        id: 12,
        question: 'Can I catch an infection from donating?',
        answer: 'No. Because we use sterile equipment for every donor, there is no risk of contracting any blood-borne diseases during the process.',
      },
    ],
    preparation: [
      {
        id: 13,
        question: 'What should I eat before my appointment?',
        answer: 'Eat a healthy, iron-rich meal (like lean meat, beans, or spinach). Avoid fatty foods, which can interfere with blood testing.',
      },
      {
        id: 14,
        question: 'How much water should I drink?',
        answer: 'Hydration is key. Drink an extra 16 oz of water shortly before your appointment to make the collection process smoother.',
      },
      {
        id: 15,
        question: 'What do I need to bring with me?',
        answer: 'Please bring a valid form of identification, such as a driver’s license, donor card, or passport.',
      },
      {
        id: 16,
        question: 'Should I get extra sleep before donating?',
        answer: 'Yes. A full night’s sleep (7–9 hours) ensures your body is well-rested and helps prevent post-donation fatigue.',
      },
    ],
  };

  const toggleFAQ = (id: number) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="pt-10 pb-8 px-4">
        <GlobalHeading
          badge="Help Center"
          badgeIcon={HelpCircle}
          title={<span>Frequently Asked <span className="text-red-600">Questions</span></span>}
          description="Find answers to common questions about blood donation, eligibility, and how you can help save lives."
          align="center"
          className="mb-8"
        />
      </div>

      {/* Category Filter Buttons */}
      <div className="px-4 pb-8">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: { 
                opacity: 1, 
                transition: { staggerChildren: 0.1, delayChildren: 0.4 } 
              },
            }}
            className="flex flex-wrap justify-center gap-3 md:gap-4"
          >
            {categories.map((category) => {
              const Icon = category.icon;
              const isActive = activeCategory === category.id;
              return (
                <motion.button
                  key={category.id}
                  variants={{
                    hidden: { y: 20, opacity: 0 },
                    visible: { y: 0, opacity: 1 },
                  }}
                  onClick={() => {
                    setActiveCategory(category.id);
                    setOpenFAQ(null);
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-full font-medium transition-all duration-300 ${
                    isActive
                      ? 'bg-red-600 text-white shadow-lg shadow-red-200 ring-2 ring-red-100 ring-offset-2'
                      : 'bg-white text-gray-600 hover:bg-red-50 hover:text-red-600 border border-gray-200 hover:border-red-100'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-gray-500 group-hover:text-red-600'}`} />
                  <span className="text-sm md:text-base whitespace-nowrap">{category.name}</span>
                </motion.button>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* FAQ Accordion */}
      <div className="px-4 pb-16" id="faq-list">
        <div className="max-w-3xl mx-auto">
          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="space-y-4"
          >
            {/* Use AnimatePresence for smooth category transition */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory} // Key changes to trigger the AnimatePresence transition
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                {faqData[activeCategory].map((faq) => (
                  <motion.div
                    key={faq.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                      openFAQ === faq.id 
                        ? 'bg-red-50/50 border-red-100 shadow-sm' 
                        : 'bg-white border-gray-100 hover:border-red-100 hover:shadow-sm'
                    }`}
                  >
                    <button
                      onClick={() => toggleFAQ(faq.id)}
                      className="w-full px-6 py-5 flex items-center justify-between text-left transition-all duration-300"
                    >
                      <span className={`font-semibold text-base md:text-lg pr-4 transition-colors duration-300 ${
                        openFAQ === faq.id ? 'text-red-700' : 'text-gray-800'
                      }`}>
                        {faq.question}
                      </span>
                      <div
                        className={`flex-shrink-0 p-1 rounded-full transition-all duration-300 ${
                          openFAQ === faq.id ? 'bg-red-100 text-red-600 rotate-180' : 'bg-gray-100 text-gray-500'
                        }`}
                      >
                        <ChevronDown className="w-5 h-5" />
                      </div>
                    </button>
                    
                    {/* Framer Motion for height animation */}
                    <AnimatePresence initial={false}>
                      {openFAQ === faq.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: 'easeInOut' }}
                        >
                          <div className="px-6 pb-6 text-gray-600 text-sm md:text-base leading-relaxed border-t border-red-100/50 pt-4">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
