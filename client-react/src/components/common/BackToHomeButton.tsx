'use client';

import Link from 'next/link';
import { Home } from 'lucide-react';

const BackToHomeButton = () => {
  return (
    <Link 
      href="/" 
      className="absolute top-4 left-4 p-2.5 text-gray-700 hover:text-white bg-white hover:bg-red-600 rounded-full shadow-md hover:shadow-lg transition-all duration-300 z-50 flex items-center justify-center border border-gray-200 group"
      aria-label="Back to Home"
    >
      <Home size={24} className="transition-transform duration-300 group-hover:scale-110" />
    </Link>
  );
};

export default BackToHomeButton;
