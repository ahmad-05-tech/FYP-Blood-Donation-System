'use client';

import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { FaUserPlus, FaHandsHelping, FaHeartbeat, FaDonate } from 'react-icons/fa';

interface Step {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
  color: string;
}

const steps: Step[] = [
  {
    icon: FaUserPlus,
    title: 'Register',
    description: 'Sign up as a donor, patient, or volunteer to join our verified network.',
    color: 'bg-[#9F0712]',
  },
  {
    icon: FaHandsHelping,
    title: 'Connect',
    description: 'Easily connect donors with patients in need through our platform.',
    color: 'bg-[#9F0712]',
  },
  {
    icon: FaHeartbeat,
    title: 'Support',
    description: 'Provide life-saving donations and assistance to those who need it.',
    color: 'bg-[#9F0712]',
  },
  {
    icon: FaDonate,
    title: 'Track & Celebrate',
    description: 'Monitor impact and celebrate successful recoveries and contributions.',
    color: 'bg-[#9F0712]',
  },
];

const StepCard = ({ step, delay }: { step: Step; delay: number }) => {
  const Icon = step.icon;
  return (
    <div
      className="relative flex flex-col items-center md:items-start transition-transform duration-500 ease-in-out hover:scale-105"
      data-aos="fade-up"
      data-aos-delay={delay}
    >
      <div className={`flex items-center justify-center w-16 h-16 rounded-full ${step.color} mb-4 shadow-lg`}>
        <Icon className="text-white text-3xl" />
      </div>
      <div className="bg-white p-6 rounded-3xl shadow-lg max-w-xs text-center md:text-left">
        <h3 className="text-xl font-bold text-[#1D3557]">{step.title}</h3>
        <p className="text-gray-600 mt-2">{step.description}</p>
      </div>
      {/* Connector line for mobile */}
      <div className="md:hidden w-1 h-12 bg-gray-200 mt-4"></div>
    </div>
  );
};

const HowItWorksPage = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-cubic',
    });
  }, []);

  return (
    <main className="relative bg-white py-12 overflow-hidden">
      {/* Background Blurs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-red-50 rounded-full blur-[120px] opacity-50 -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-50 rounded-full blur-[120px] opacity-50 -z-10" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-black text-[#1D3557] mb-6" data-aos="fade-up">
          How It Works
        </h2>
        <p className="text-gray-700 text-lg md:text-xl mb-16 max-w-3xl mx-auto" data-aos="fade-up" data-aos-delay={200}>
          Our platform makes connecting donors and patients simple, safe, and impactful. Follow these steps to get started.
        </p>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line for desktop */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gray-200" />
          <div className="space-y-12 md:space-y-0 md:grid md:grid-cols-4 md:gap-12">
            {steps.map((step, idx) => (
              <div key={idx} className={`flex flex-col items-center md:items-${idx % 2 === 0 ? 'end' : 'start'}`}>
                <StepCard step={step} delay={idx * 150} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};

export default HowItWorksPage;